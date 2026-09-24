import { API_URL_SINGIN } from "@/config/api";

export interface signinCredentials {  
    email: string;
    senha: string;
}
 
export interface signinResponse {
  accessToken: string;
  user: {
    id: string;
    email: string;
    senha: string;
  };
}




export async function signin(credentials: signinCredentials): Promise<signinResponse> {
  const response = await fetch(API_URL_SINGIN, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.message ?? "Falha ao fazer loginaa");
  }

  return response.json();
}




