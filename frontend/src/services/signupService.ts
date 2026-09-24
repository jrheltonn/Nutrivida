import { API_URL_SINGUP } from "@/config/api";

export interface signupCredentials {  
    nome: string  
    email: string;
    senha: string;
}
 
export interface signupResponse {
  accessToken: string;
  user: {
    nome: string;
    email: string;
    message: string;
  };
}




export async function signup(credentials: signupCredentials): Promise<signupResponse> {
  const response = await fetch(API_URL_SINGUP, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message ?? "Falha ao fazer login");
  }

  return response.json();
}




