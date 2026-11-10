import { API_URL } from "@/config/api";
import { fetchAutenticado } from "./autenticacao";

export type TipoRefeicao = "cafe_da_manha" | "almoco" | "lanche" | "jantar";

export interface AlimentoConsumoApi {
  id_alimento: number;
  descricao: string;
  energia_kcal: number | null;
  proteina_g: number | null;
  carboidratos_g: number | null;
  lipidios_g: number | null;
}

export interface ItemConsumoApi {
  id_alimento: number;
  quantidade_g: number | string;
  alimento: AlimentoConsumoApi | null;
}

export interface ConsumoApi {
  id_consumo: number;
  data_consumo: string;
  horario: string | null;
  dia_semana: string | null;
  tipo_refeicao: TipoRefeicao;
  item_consumido: ItemConsumoApi[];
}

export interface NovoConsumo {
  data_consumo: string;
  horario?: string;
  tipo_refeicao: TipoRefeicao;
  itens: {
    id_alimento: number;
    quantidade_g: number;
  }[];
}

async function lancarErro(response: Response, mensagemPadrao: string): Promise<never> {
  const corpo = await response.json().catch(() => null);
  const mensagem = Array.isArray(corpo?.message)
    ? corpo.message.join("\n")
    : corpo?.message;

  throw new Error(mensagem ?? mensagemPadrao);
}

export async function buscarConsumosDoDia(data: string): Promise<ConsumoApi[]> {
  const response = await fetchAutenticado(
    `${API_URL}/consumos?data=${encodeURIComponent(data)}`,
  );

  if (!response.ok) {
    await lancarErro(response, "Erro ao buscar o diário");
  }

  return response.json();
}

export async function registrarConsumo(payload: NovoConsumo): Promise<ConsumoApi[]> {
  const response = await fetchAutenticado(`${API_URL}/consumos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    await lancarErro(response, "Erro ao salvar o alimento no diário");
  }

  return response.json();
}

export async function removerItemConsumo(
  idConsumo: number,
  idAlimento: number,
): Promise<void> {
  const response = await fetchAutenticado(
    `${API_URL}/consumos/${idConsumo}/itens/${idAlimento}`,
    { method: "DELETE" },
  );

  if (!response.ok) {
    await lancarErro(response, "Erro ao remover o alimento do diário");
  }
}
