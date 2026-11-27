import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { API_URL } from "@/config/api";

// chave de armazenamento
const TOKEN_KEY = "nutrivida_access_token";
const REFRESH_TOKEN_KEY = "nutrivida_refresh_token";

export interface PerfilPacienteSessao {
  uuid: string;
  uuid_nutricionista?: string;
  meta?: string;
  data_nascimento?: string;
  preferencias?: string[] | null;
  restricoes?: string[] | null;
  primeiro_acesso?: boolean;
}

export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface UsuarioSessao {
  uuid: string;
  nome: string;
  email: string;
  senha_hash?: string;
  telefone?: string;
  tipo_usuario?: "nutricionista" | "paciente";
  foto?: unknown;
  perfilPaciente?: PerfilPacienteSessao | PerfilPacienteSessao[] | null;
  perfilResponsavel?: unknown;
  perfilNutricionista?: {
    crn: string;
  };
  documentos?: unknown[];
}

export interface LoginResponse {
  acess_token: string;
  refresh_token: string;
  user: UsuarioSessao;
  message: string;
}

export async function salvarToken(token: string): Promise<void> {
  if (Platform.OS === "web") {
    localStorage.setItem(TOKEN_KEY, token);
    return;
  }

  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function obterToken(): Promise<string | null> {
  if (Platform.OS === "web") {
    return localStorage.getItem(TOKEN_KEY);
  }

  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function salvarRefreshToken(refreshToken: string): Promise<void> {
  if (Platform.OS === "web") {
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    return;
  }

  await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
}

export async function obterRefreshToken(): Promise<string | null> {
  if (Platform.OS === "web") {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
}

export async function removerToken(): Promise<void> {
  if (Platform.OS === "web") {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    return;
  }

  await SecureStore.deleteItemAsync(TOKEN_KEY);
  await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
}

export async function loginNutricionista(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  const responseNutricionista = await fetch(
    `${API_URL}/auth/signin/nutricionista`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    },
  );

  if (!responseNutricionista.ok) {
    const errorBody = await responseNutricionista.json().catch(() => null);
    throw new Error(errorBody?.message ?? "Falha ao fazer login");
  }

  return responseNutricionista.json();
}

export async function loginPaciente(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  const responsePaciente = await fetch(`${API_URL}/auth/signin/paciente`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!responsePaciente.ok) {
    const errorBody = await responsePaciente.json().catch(() => null);
    throw new Error(errorBody?.message ?? "Falha ao fazer login");
  }

  return responsePaciente.json();
}

let renovacaoEmAndamento: Promise<string | null> | null = null;

async function tentarRenovarToken(): Promise<string | null> {
  if (renovacaoEmAndamento) {
    return renovacaoEmAndamento;
  }

  renovacaoEmAndamento = (async () => {
    const refreshToken = await obterRefreshToken();
    if (!refreshToken) return null;

    try {
      const response = await fetch(`${API_URL}/auth/refresh`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${refreshToken}`,
        },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (!response.ok) {
        return null;
      }

      const dados = await response.json().catch(() => null);
      const novoAccessToken: string | undefined =
        dados?.acess_token ?? dados?.access_token;

      if (!novoAccessToken) {
        return null;
      }

      await salvarToken(novoAccessToken);

      if (dados?.refresh_token) {
        await salvarRefreshToken(dados.refresh_token);
      }

      return novoAccessToken;
    } catch {
      return null;
    } finally {
      renovacaoEmAndamento = null;
    }
  })();

  return renovacaoEmAndamento;
}

export async function fetchAutenticado(
  url: string,
  options: RequestInit = {},
): Promise<Response> {
  const executarRequisicao = (bearerToken: string | null) => {
    const headers = new Headers(options.headers);
    if (bearerToken) {
      headers.set("Authorization", `Bearer ${bearerToken}`);
    }
    return fetch(url, { ...options, headers });
  };

  const tokenAtual = await obterToken();
  let response = await executarRequisicao(tokenAtual);

  if (response.status === 401) {
    const novoToken = await tentarRenovarToken();

    if (novoToken) {
      response = await executarRequisicao(novoToken);
    }

    if (response.status === 401) {
      await removerToken();
      throw new Error("Não autorizado. Faça login novamente.");
    }
  }

  return response;
}

export async function obterSessaoAtual(): Promise<UsuarioSessao> {
  const response = await fetchAutenticado(`${API_URL}/auth/me`, {
    method: "GET",
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message ?? "Sessão inválida ou expirada.");
  }

  return response.json();
}

export async function atualizarSenhaPrimeiroAcesso(
  novaSenha: string,
): Promise<void> {
  const response = await fetchAutenticado(`${API_URL}/auth/primeiro-acesso`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ senha: novaSenha }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const mensagem = Array.isArray(errorBody?.message)
      ? errorBody.message.join("\n")
      : errorBody?.message;
    throw new Error(mensagem ?? "Não foi possível atualizar a senha.");
  }
}