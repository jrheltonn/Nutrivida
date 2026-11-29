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

const TAMANHO_LOTE = 30;

async function requisitarAlimentos(url: string): Promise<AlimentoBanco[]> {
  const response = await fetchAutenticado(url);

  if (!response.ok) {
    const erro = await response.json().catch(() => null);
    throw new Error(erro?.message ?? "Erro ao buscar alimentos");
  }

  return response.json();
}

export async function buscarAlimentos(): Promise<AlimentoBanco[]> {
  return requisitarAlimentos(`${API_URL}/alimento`);
}

export async function buscarAlimentosEmLotes(
  aoReceberLote: (alimentos: AlimentoBanco[]) => void,
): Promise<AlimentoBanco[]> {
  const alimentos: AlimentoBanco[] = [];

  for (let offset = 0; ; offset += TAMANHO_LOTE) {
    const lote = await requisitarAlimentos(
      `${API_URL}/alimento/pagina?offset=${offset}`,
    );
    if (lote.length === 0) {
      break;
    }

    alimentos.push(...lote);
    aoReceberLote(lote);

    if (lote.length < TAMANHO_LOTE) {
      break;
    }
  }

  return alimentos;
}
