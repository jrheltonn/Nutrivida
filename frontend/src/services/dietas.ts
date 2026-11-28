import type { ConfiguracaoDieta } from "@/types/planoAlimentar";
import { converterPlanoParaApi } from "@/utils/converterPlanoParaApi";
import { fetchAutenticado } from "@/services/autenticacao";
import { API_URL } from "@/config/api";

async function enviarDieta(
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

export function salvarDieta(
  plano: ConfiguracaoDieta,
  nomeDieta: string,
  pacienteId: string,
) {
  return enviarDieta(plano, nomeDieta, pacienteId, "POST");
}

export function atualizarDieta(
  dietaId: string,
  plano: ConfiguracaoDieta,
  nomeDieta: string,
  pacienteId: string,
) {
  return enviarDieta(plano, nomeDieta, pacienteId, "PATCH", dietaId);
}
