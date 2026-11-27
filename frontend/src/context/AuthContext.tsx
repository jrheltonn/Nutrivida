import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  loginNutricionista as autenticarNutricionista,
  loginPaciente as autenticarPaciente,
  obterRefreshToken,
  obterSessaoAtual,
  obterToken,
  removerToken,
  salvarRefreshToken,
  salvarToken,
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
  primeiroAcesso: boolean;
  carregando: boolean;
  login: (
    credentials: LoginCredentials,
    tipo?: TipoUsuario,
  ) => Promise<LoginResponse>;
  logout: () => Promise<void>;
  concluirPrimeiroAcesso: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [sessao, setSessao] = useState<LoginResponse | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function restaurarSessao() {
      try {
        const accessToken = await obterToken();
        const refreshToken = await obterRefreshToken();

        // Guia anônima ou usuário deslogado
        if (!accessToken && !refreshToken) {
          return;
        }

        // Valida no back-end (e renova via refresh token se o access token venceu)
        const usuarioAtual = await obterSessaoAtual();
        const tokenValido = await obterToken();
        const refreshAtual = await obterRefreshToken();

        setToken(tokenValido);
        setSessao({
          acess_token: tokenValido ?? "",
          refresh_token: refreshAtual ?? "",
          user: usuarioAtual,
          message: "Sessão restaurada",
        });
      } catch {
        // Token forjado, revogado ou refresh token expirado
        await removerToken();
        setToken(null);
        setSessao(null);
      } finally {
        setCarregando(false);
      }
    }

    restaurarSessao();
  }, []);

  const login = async (
    credentials: LoginCredentials,
    tipo: TipoUsuario = "paciente",
  ) => {
    const resposta =
      tipo === "nutricionista"
        ? await autenticarNutricionista(credentials)
        : await autenticarPaciente(credentials);

    const { acess_token: tokenRecebido, refresh_token: refreshRecebido } =
      resposta;

    await salvarToken(tokenRecebido);
    if (refreshRecebido) {
      await salvarRefreshToken(refreshRecebido);
    }

    setToken(tokenRecebido);
    setSessao(resposta);
    return resposta;
  };

  const logout = async () => {
    await removerToken();
    setToken(null);
    setSessao(null);
  };

  const temPerfilNutri = Array.isArray(sessao?.user?.perfilNutricionista)
    ? sessao.user.perfilNutricionista.length > 0
    : Boolean(sessao?.user?.perfilNutricionista);

  const perfilPac = Array.isArray(sessao?.user?.perfilPaciente)
    ? sessao.user.perfilPaciente[0]
    : sessao?.user?.perfilPaciente;

  const primeiroAcesso = Boolean(perfilPac?.primeiro_acesso);

  const concluirPrimeiroAcesso = () => {
    setSessao((anterior) => {
      if (!anterior) return null;

      const perfilAtual = anterior.user.perfilPaciente;
      const perfilAtualizado = Array.isArray(perfilAtual)
        ? perfilAtual.map((p, index) =>
            index === 0 ? { ...p, primeiro_acesso: false } : p,
          )
        : perfilAtual
          ? { ...perfilAtual, primeiro_acesso: false }
          : perfilAtual;

      return {
        ...anterior,
        user: {
          ...anterior.user,
          perfilPaciente: perfilAtualizado,
        },
      };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        sessao,
        usuario: sessao?.user ?? null,
        tipoUsuario: temPerfilNutri
          ? "nutricionista"
          : sessao
            ? "paciente"
            : null,
        primeiroAcesso,
        carregando,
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