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
} from "@/services/autenticacao";

interface AuthContextValue {
  token: string | null;
  carregando: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProviderNutricionista({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    obterToken()
      .then(setToken)
      .finally(() => setCarregando(false));
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const { acess_token: tokenRecebido } = await autenticarNutricionista(credentials);
    await salvarToken(tokenRecebido);
    setToken(tokenRecebido);
  };

  const logout = async () => {
    await removerToken();
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, carregando, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProviderPaciente({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    obterToken()
      .then(setToken)
      .finally(() => setCarregando(false));
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const { acess_token: tokenRecebido } = await autenticarPaciente(credentials);
    await salvarToken(tokenRecebido);
    setToken(tokenRecebido);
  };

  const logout = async () => {
    await removerToken();
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, carregando, login, logout }}>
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
