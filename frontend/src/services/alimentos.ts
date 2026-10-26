import { fetchAutenticado } from "./autenticacao";

export type AlimentoBanco = {
  id_alimento: number;
  descricao: string;
  energia_kcal: number;
  proteina_g: number;
  carboidratos_g: number;
  lipidios_g: number;
};

export async function buscarAlimentos(): Promise<AlimentoBanco[]> {
  const response = await fetchAutenticado(`http://localhost:3000/alimento`);

  if (!response.ok) {
    const erro = await response.json().catch(() => null);
    throw new Error(erro?.message ?? "Erro ao buscar alimentos");
  }

  return response.json();
}