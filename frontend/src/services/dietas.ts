import type { ConfiguracaoDieta } from "@/types/planoAlimentar";
import { converterPlanoParaApi } from "@/utils/converterPlanoParaApi";
import { fetchAutenticado } from "@/services/autenticacao";

const API_URL = "http://localhost:3000";

export interface DietaPaciente {
  id: string;
  nome: string;
  uuid_paciente: string;
  uuid_nutricionista: string;
  descricao?: string | null;
}

export async function salvarDieta(
  plano: ConfiguracaoDieta,
  nomeDieta: string,
  pacienteId: string,
) {
  const dados = converterPlanoParaApi(plano, nomeDieta);

  const resposta = await fetchAutenticado(
    `${API_URL}/dietas/paciente/${encodeURIComponent(pacienteId)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    },
  );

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
