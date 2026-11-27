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