import { fetchAutenticado } from "@/services/autenticacao";
import { API_URL } from "@/config/api";

export interface MetasPaciente {
  caloriaMeta: number;
  carboMeta: number;
  proteinaMeta: number;
  gorduraMeta: number;
  hidratacaoMeta: number;
}

export async function buscarMetasPaciente(
  pacienteId: string,
): Promise<MetasPaciente> {
  const response = await fetchAutenticado(
    `${API_URL}/cadastro/paciente/${pacienteId}/metas`,
    {
      method: "GET",
    },
  );
  if (!response.ok) {
    const erro = await response.json().catch(() => null);
    throw new Error(erro?.message ?? "Erro ao buscar metas do paciente.");
  }

  return response.json();
}
