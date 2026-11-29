import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  loginNutricionista as autenticarNutricionista,
  loginPaciente as autenticarPaciente,
  obterRefreshToken,
  obterToken,
  registrarExpiracaoSessao,
  removerToken,
  renovarAcesso,
  salvarTokens,
  validarSessao,
  type LoginCredentials,
  type LoginResponse,
  type UsuarioSessao,
} from "@/services/autenticacao";

export type TipoUsuario = "paciente" | "nutricionista";

interface AuthContextValue {
  token: string | null;
  sessao: LoginResponse | null;
  usuario: UsuarioSessao | null;
  tipoUsuario: TipoUsuario | null;
  perfis: TipoUsuario[];
  primeiroAcesso: boolean;
  carregando: boolean;
  erroAutenticacao: string | null;
  login: (
    credentials: LoginCredentials,
    tipo?: TipoUsuario,
  ) => Promise<LoginResponse>;
  logout: () => Promise<void>;
  concluirPrimeiroAcesso: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function temPerfilAtivo(perfil: unknown): boolean {
  return Array.isArray(perfil) ? perfil.length > 0 : Boolean(perfil);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [sessao, setSessao] = useState<LoginResponse | null>(null);
  const [usuario, setUsuario] = useState<UsuarioSessao | null>(null);
  const [perfis, setPerfis] = useState<TipoUsuario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erroAutenticacao, setErroAutenticacao] = useState<string | null>(null);
  const authRevision = useRef(0);

  useEffect(() => {
    let ativo = true;
    const revision = authRevision.current;

    async function restaurarSessao() {
      try {
        const tokenSalvo = await obterToken();
        if (!ativo || !tokenSalvo) return;

        const refreshToken = await obterRefreshToken();
        const tokenSessao = refreshToken
          ? await renovarAcesso()
          : tokenSalvo;
        if (!ativo || !tokenSessao) return;

        const usuarioValidado = await validarSessao(tokenSessao);
        if (!ativo || revision !== authRevision.current) return;
        if (!usuarioValidado) {
          if ((await obterToken()) === tokenSessao) {
            await removerToken();
          }
          return;
        }

        const perfisValidados = [
          temPerfilAtivo(usuarioValidado.perfilPaciente) ? "paciente" : null,
          temPerfilAtivo(usuarioValidado.perfilNutricionista)
            ? "nutricionista"
            : null,
        ].filter((perfil): perfil is TipoUsuario => perfil !== null);

        if (perfisValidados.length === 0) {
          await removerToken();
          return;
        }

        const refreshAtual = await obterRefreshToken();

        setToken(tokenSessao);
        setUsuario(usuarioValidado);
        setPerfis(perfisValidados);
        setSessao({
          acess_token: tokenSessao,
          refresh_token: refreshAtual ?? "",
          user: usuarioValidado,
          message: "Sessão restaurada",
        });
      } catch (error) {
        if (ativo && revision === authRevision.current) {
          setErroAutenticacao(
            error instanceof Error
              ? error.message
              : "Não foi possível validar a sessão.",
          );
        }
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    void restaurarSessao();
    return () => {
      ativo = false;
    };
  }, []);

  useEffect(
    () =>
      registrarExpiracaoSessao(() => {
        authRevision.current += 1;
        setToken(null);
        setSessao(null);
        setUsuario(null);
        setPerfis([]);
        setErroAutenticacao("Sessão expirada. Faça login novamente.");
      }),
    [],
  );

  const login = async (
    credentials: LoginCredentials,
    tipo: TipoUsuario = "paciente",
  ) => {
    authRevision.current += 1;
    setErroAutenticacao(null);
    const resposta =
      tipo === "nutricionista"
        ? await autenticarNutricionista(credentials)
        : await autenticarPaciente(credentials);

    const perfisRecebidos = [
      temPerfilAtivo(resposta.user.perfilPaciente) ? "paciente" : null,
      temPerfilAtivo(resposta.user.perfilNutricionista)
        ? "nutricionista"
        : null,
    ].filter((perfil): perfil is TipoUsuario => perfil !== null);

    if (!perfisRecebidos.includes(tipo)) {
      throw new Error("Esta conta não tem acesso a este tipo de perfil.");
    }

    const { acess_token: tokenRecebido } = resposta;
    await salvarTokens(tokenRecebido, resposta.refresh_token);

    setToken(tokenRecebido);
    setSessao(resposta);
    setUsuario(resposta.user);
    setPerfis(perfisRecebidos);
    return resposta;
  };

  const logout = async () => {
    authRevision.current += 1;
    setToken(null);
    setSessao(null);
    setUsuario(null);
    setPerfis([]);
    setErroAutenticacao(null);
    await removerToken();
  };

  const perfilPacienteAtual =
    usuario?.perfilPaciente ?? sessao?.user?.perfilPaciente;

  const perfilPac = Array.isArray(perfilPacienteAtual)
    ? perfilPacienteAtual[0]
    : perfilPacienteAtual;

  const primeiroAcesso = Boolean(perfilPac?.primeiro_acesso);

  const concluirPrimeiroAcesso = () => {
    const atualizarPerfilPaciente = (
      perfilAtual: UsuarioSessao["perfilPaciente"],
    ) =>
      Array.isArray(perfilAtual)
        ? perfilAtual.map((p, index) =>
            index === 0 ? { ...p, primeiro_acesso: false } : p,
          )
        : perfilAtual
          ? { ...perfilAtual, primeiro_acesso: false }
          : perfilAtual;

    setUsuario((anterior) => {
      if (!anterior) return null;
      return {
        ...anterior,
        perfilPaciente: atualizarPerfilPaciente(anterior.perfilPaciente),
      };
    });

    setSessao((anterior) => {
      if (!anterior) return null;
      return {
        ...anterior,
        user: {
          ...anterior.user,
          perfilPaciente: atualizarPerfilPaciente(anterior.user.perfilPaciente),
        },
      };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        sessao,
        usuario,
        tipoUsuario: perfis.includes("nutricionista")
          ? "nutricionista"
          : perfis.includes("paciente")
            ? "paciente"
            : null,
        perfis,
        primeiroAcesso,
        carregando,
        erroAutenticacao,
        login,
        logout,
        concluirPrimeiroAcesso,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }

  return context;
}