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
  carregando: boolean;
  login: (
    credentials: LoginCredentials,
    tipo?: TipoUsuario,
  ) => Promise<LoginResponse>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProviderNutricionista({
  children,
}: {
  children: ReactNode;
}) {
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

  return (
    <AuthContext.Provider
      value={{
        token,
        sessao,
        usuario: sessao?.user ?? null,
        tipoUsuario: sessao?.user.perfilNutricionista
          ? "nutricionista"
          : sessao
            ? "paciente"
            : null,
        carregando,
        login,
        logout,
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
