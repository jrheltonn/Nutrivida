import type { ConfiguracaoDieta } from "@/types/planoAlimentar";
import { converterPlanoParaApi } from "@/utils/converterPlanoParaApi";
import { fetchAutenticado } from "@/services/autenticacao";
import { API_URL } from "@/config/api";

export interface ItemDietaApi {
  id: string;
  refeicao_id: string;
  alimento_id: number;
  quantidade: number;
}

export interface RefeicaoDietaApi {
  id: string;
  dia_dieta_id: string;
  tipo: string;
  horario: string | null;
  local: string | null;
  itens: ItemDietaApi[];
}

export interface DiaDietaApi {
  id: string;
  dieta_id: string;
  dia_da_semana: number; // 1 = Segunda ... 7 = Domingo
  refeicoes: RefeicaoDietaApi[];
}

export interface DietaPaciente {
  id: string;
  nome: string;
  uuid_paciente: string;
  uuid_nutricionista: string;
  descricao?: string | null;
  dias: DiaDietaApi[];
}

export async function salvarDieta(
  plano: ConfiguracaoDieta,
  nomeDieta: string,
  pacienteId: string,
  method: "POST" | "PATCH",
  dietaId?: string,
) {
  if (method === "PATCH" && !dietaId) {
    throw new Error("O identificador da dieta é obrigatório para atualização.");
  }
  const dados = converterPlanoParaApi(plano, nomeDieta);
  const endpoint =
    method === "PATCH"
      ? `${API_URL}/dietas/${encodeURIComponent(dietaId!)}`
      : `${API_URL}/dietas/paciente/${encodeURIComponent(pacienteId)}`;

  const resposta = await fetchAutenticado(endpoint, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  if (!resposta.ok) {
    const erro = await resposta.json().catch(() => null);

    const mensagem = Array.isArray(erro?.message)
      ? erro.message.join(", ")
      : (erro?.message ?? `Erro HTTP ${resposta.status}`);

    throw new Error(mensagem);
  }

  return resposta.json();
}

export async function buscarDietasPaciente(
  pacienteId: string,
): Promise<DietaPaciente[]> {
  const resposta = await fetchAutenticado(
    `${API_URL}/dietas/paciente/${encodeURIComponent(pacienteId)}`,
    {
      method: "GET",
    },
  );
  if (!resposta.ok) {
    throw new Error(`Erro ao buscar dietas do paciente: ${resposta.status}`);
  }
  return (await resposta.json()) as DietaPaciente[];
}
