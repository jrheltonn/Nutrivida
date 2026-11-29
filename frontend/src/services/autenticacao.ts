import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { API_URL } from "@/config/api";

// chave de armazenamento
const TOKEN_KEY = "nutrivida_access_token";
const REFRESH_TOKEN_KEY = "nutrivida_refresh_token";

let aoExpirarSessao: (() => void) | null = null;
let renovacaoEmAndamento: Promise<string | null> | null = null;

export function registrarExpiracaoSessao(
  callback: () => void,
): () => void {
  aoExpirarSessao = callback;
  return () => {
    if (aoExpirarSessao === callback) {
      aoExpirarSessao = null;
    }
  };
}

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

export async function validarSessao(
  token: string,
): Promise<UsuarioSessao | null> {
  const response = await fetch(`${API_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401 || response.status === 403) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Não foi possível validar a sessão (HTTP ${response.status}).`,
    );
  }

  const usuario: unknown = await response.json();
  if (
    typeof usuario !== "object" ||
    usuario === null ||
    !("uuid" in usuario) ||
    typeof usuario.uuid !== "string" ||
    !("email" in usuario) ||
    typeof usuario.email !== "string"
  ) {
    throw new Error("Resposta inválida ao validar a sessão.");
  }

  return usuario as UsuarioSessao;
}

export async function salvarToken(token: string): Promise<void> {
  if (Platform.OS === "web") {
    localStorage.setItem(TOKEN_KEY, token);
    return;
  }

  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function salvarRefreshToken(token: string): Promise<void> {
  if (Platform.OS === "web") {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
    return;
  }

  await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, token);
}

export async function salvarTokens(
  token: string,
  refreshToken: string,
): Promise<void> {
  await salvarToken(token);
  await salvarRefreshToken(refreshToken);
}

export async function obterToken(): Promise<string | null> {
  if (Platform.OS === "web") {
    return localStorage.getItem(TOKEN_KEY);
  }

  return SecureStore.getItemAsync(TOKEN_KEY);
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

export async function renovarAcesso(): Promise<string | null> {
  if (renovacaoEmAndamento) {
    return renovacaoEmAndamento;
  }

  renovacaoEmAndamento = (async () => {
    const refreshToken = await obterRefreshToken();
    if (!refreshToken) {
      return null;
    }

    const response = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    if (response.status === 401 || response.status === 403) {
      await removerToken();
      aoExpirarSessao?.();
      return null;
    }

    if (!response.ok) {
      throw new Error(
        `Não foi possível renovar a sessão (HTTP ${response.status}).`,
      );
    }

    const tokens: unknown = await response.json();
    if (
      typeof tokens !== "object" ||
      tokens === null ||
      !("acess_token" in tokens) ||
      typeof tokens.acess_token !== "string" ||
      !("refresh_token" in tokens) ||
      typeof tokens.refresh_token !== "string"
    ) {
      throw new Error("Resposta inválida ao renovar a sessão.");
    }

    await salvarTokens(tokens.acess_token, tokens.refresh_token);
    return tokens.acess_token;
  })();

  try {
    return await renovacaoEmAndamento;
  } finally {
    renovacaoEmAndamento = null;
  }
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

export async function fetchAutenticado(
  url: string,
  options: RequestInit = {},
): Promise<Response> {
  const token = await obterToken();
  const headers = new Headers(options.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  } else {
    throw new Error("Sessão não encontrada. Faça login novamente.");
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401) {
    const tokenRenovado = await renovarAcesso();
    if (tokenRenovado) {
      headers.set("Authorization", `Bearer ${tokenRenovado}`);
      const respostaRenovada = await fetch(url, { ...options, headers });
      if (respostaRenovada.status !== 401) {
        return respostaRenovada;
      }
    }

    await removerToken();
    aoExpirarSessao?.();
    throw new Error("Não autorizado. Faça login novamente.");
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