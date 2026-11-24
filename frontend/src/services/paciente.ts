import { API_URL } from "@/config/api";
import { fetchAutenticado } from "./autenticacao";
import type { Plano } from "@/types/paciente";

export async function buscarMinhasMetas(): Promise<Plano> {
  const response = await fetchAutenticado(`${API_URL}/cadastro/me/metas`); // ajuste a rota real
  if (!response.ok) throw new Error("Erro ao buscar metas");
  return response.json();
}