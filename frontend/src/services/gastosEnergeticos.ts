import { fetchAutenticado } from "@/services/autenticacao";
import { API_URL } from "@/config/api";

export type MetodoCalculo = "HarrisBenedict" | "MifflinStJeor";

export type NivelAtividade =
  | "Sedentário"
  | "Leve"
  | "Moderado"
  | "Intenso"
  | "Muito intenso";

export interface DadosGastoEnergetico {
  peso_kg: number;
  altura_cm: number;
  idade_anos: number;
  sexo_calculo: "M" | "F";
  metodo: MetodoCalculo;
  nivel_atividade: NivelAtividade;
  observacoes?: string;
}

export interface GastoEnergetico extends DadosGastoEnergetico {
  uuid?: string;
  uuid_paciente: string;
  data_calculo: string;
  tmb_kcal: number;
  fator_atividade: number;
  get_kcal: number;
}

const API = `${API_URL}/calculo`;

async function verificarResposta(response: Response) {
  if (!response.ok) {
    const erro = await response.json().catch(() => null);

    const mensagem = Array.isArray(erro?.message)
      ? erro.message.join("\n")
      : erro?.message;

    throw new Error(mensagem ?? "Erro ao processar gastos energéticos");
  }

  return response.json();
}

export async function calcularGastoEnergetico(
  uuidPaciente: string,
  dados: DadosGastoEnergetico,
): Promise<GastoEnergetico> {
  const response = await fetchAutenticado(`${API}/calcular/${uuidPaciente}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  return verificarResposta(response);
}

export async function salvarGastoEnergetico(
  uuidPaciente: string,
  dados: DadosGastoEnergetico,
): Promise<GastoEnergetico> {
  const response = await fetchAutenticado(`${API}/salvar/${uuidPaciente}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  return verificarResposta(response);
}
export async function buscarUltimoGastoEnergetico(
  uuidPaciente: string,
): Promise<GastoEnergetico | null> {
  const response = await fetchAutenticado(`${API}/ultimo/${uuidPaciente}`, {
    method: "GET",
  });
  const { registro } = await verificarResposta(response);
  return registro ?? null;
}
