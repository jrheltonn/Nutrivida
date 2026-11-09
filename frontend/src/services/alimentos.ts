import { fetchAutenticado } from "./autenticacao";

import { API_URL } from "@/config/api";

export type AlimentoBanco = {
  id_alimento: number;
  descricao: string;
  energia_kcal: number;
  proteina_g: number;
  carboidratos_g: number;
  lipidios_g: number;
};



export async function buscarAlimentos(): Promise<AlimentoBanco[]> {

  const response = await fetchAutenticado(`${API_URL}/alimento`);

  if (!response.ok) {
    const erro = await response.json().catch(() => null);
    throw new Error(erro?.message ?? "Erro ao buscar alimentos");
  }

  //Converte de json para um objeto  Java  Script
  return response.json();
}