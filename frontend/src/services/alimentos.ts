import { fetchAutenticado } from "./autenticacao";


export type AlimentoBanco = {
  id_alimento: number;
  descricao: string;
  energia_kcal: number;
  proteina_g: number;
  carboidratos_g: number;
  lipidios_g: number;
};

const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000");

export async function buscarAlimentos(): Promise<AlimentoBanco[]> {

  const response = await fetchAutenticado(`${API_URL}/alimento`);

  if (!response.ok) {
    const erro = await response.json().catch(() => null);
    throw new Error(erro?.message ?? "Erro ao buscar alimentos");
  }

  return response.json();
}