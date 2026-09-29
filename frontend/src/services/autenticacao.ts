export interface LoginCredentials {  
    email: string;
    senha: string;
}

export interface LoginResponse { 
  acess_token: string;
  message: string;
}




export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await fetch('http://localhost:3000/auth/signin', {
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