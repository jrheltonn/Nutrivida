import { fetchAutenticado } from "@/services/autenticacao";
import { API_URL } from "@/config/api";

export type MetodoCalculo = "HarrisBenedict" | "MifflinStJeor";

export interface GastoEnergetico {
  uuid_paciente: string;
  data_calculo: string;
  peso_kg: number;
  altura_cm: number;
  idade_anos: number;
  sexo_calculo: "M" | "F";
  metodo: MetodoCalculo;
  tmb_kcal: number;
  nivel_atividade: string;
  fator_atividade: number;
  get_kcal: number;
}

const API = `${API_URL}/calculo`;

async function verificarResposta(response: Response) {
  if (!response.ok) {
    const erro = await response.json().catch(() => null);
    throw new Error(
      erro?.message ?? "Erro ao processar gastos energéticos",
    );
  }

  return response.json();
}

export async function criarGastoEnergetico(
  uuidPaciente: string,
): Promise<GastoEnergetico> {
  const response = await fetchAutenticado(`${API}/criar/${uuidPaciente}`, {
    method: "POST",
  });

  return verificarResposta(response);
}

export async function calcularGastoEnergetico(
  uuidPaciente: string,
): Promise<GastoEnergetico> {
  const response = await fetchAutenticado(`${API}/calcular/${uuidPaciente}`, {
    method: "GET",
  });

  return verificarResposta(response);
}

export async function salvarGastoEnergetico(
  dados: Omit<GastoEnergetico, "nivel_atividade">,
): Promise<GastoEnergetico> {
  const response = await fetchAutenticado(`${API}/salvar`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  return verificarResposta(response);
}