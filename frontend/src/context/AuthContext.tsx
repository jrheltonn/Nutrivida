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
  obterToken,
  removerToken,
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
    obterToken()
      .then(setToken)
      .finally(() => setCarregando(false));
  }, []);

  const login = async (
    credentials: LoginCredentials,
    tipo: TipoUsuario = "paciente",
  ) => {
    const resposta =
      tipo === "nutricionista"
        ? await autenticarNutricionista(credentials)
        : await autenticarPaciente(credentials);

    const { acess_token: tokenRecebido } = resposta;
    await salvarToken(tokenRecebido);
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