import { API_URL } from "@/config/api";
import { fetchAutenticado } from "./autenticacao";
import type { Plano, RegistroPeso } from "@/types/paciente";

export async function buscarMinhasMetas(): Promise<Plano> {
  const response = await fetchAutenticado(`${API_URL}/cadastro/me/metas`); // ajuste a rota real
  if (!response.ok) throw new Error("Erro ao buscar metas");
  return response.json();
}

export async function buscarMinhasMedicoes(): Promise<RegistroPeso[]> {
  const response = await fetchAutenticado(`${API_URL}/cadastro/me/medicoes`);
  if (!response.ok) throw new Error("Erro ao buscar medições");
  return response.json();
}

export async function buscarMetasDoPaciente(
  uuidPaciente: string,
): Promise<Plano> {
  const response = await fetchAutenticado(
    `${API_URL}/cadastro/pacientes/${uuidPaciente}/metas`,
  );
  if (!response.ok) throw new Error("Erro ao buscar metas do paciente");
  return response.json();
}

export async function atualizarMetasDoPaciente(
  uuidPaciente: string,
  metas: Partial<Plano>,
): Promise<Plano> {
  const response = await fetchAutenticado(
    `${API_URL}/cadastro/pacientes/${uuidPaciente}/metas`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(metas),
    },
  );
  if (!response.ok) throw new Error("Erro ao atualizar metas do paciente");
  return response.json();
}

export async function registrarMinhaMedicao(medicao: {
  data_medicao: string;
  peso_kg: number;
  altura_cm?: number;
  cintura_cm?: number;
  quadril_cm?: number;
}): Promise<RegistroPeso> {
  const response = await fetchAutenticado(`${API_URL}/cadastro/me/medicoes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(medicao),
  });
  if (!response.ok) throw new Error("Erro ao registrar medição");
  return response.json();
}

export async function buscarMedicoesDoPaciente(
  uuidPaciente: string,
): Promise<RegistroPeso[]> {
  const response = await fetchAutenticado(
    `${API_URL}/cadastro/pacientes/${uuidPaciente}/medicoes`,
  );
  if (!response.ok) throw new Error("Erro ao buscar medições do paciente");
  return response.json();
}

export async function registrarMedicaoDoPaciente(
  uuidPaciente: string,
  medicao: {
    data_medicao: string;
    peso_kg: number;
    altura_cm?: number;
    cintura_cm?: number;
    quadril_cm?: number;
  },
): Promise<RegistroPeso> {
  const response = await fetchAutenticado(
    `${API_URL}/cadastro/pacientes/${uuidPaciente}/medicoes`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(medicao),
    },
  );
  if (!response.ok) throw new Error("Erro ao registrar medição do paciente");
  return response.json();
}