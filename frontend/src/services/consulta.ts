import { ProximaConsulta } from "@/types/paciente";
import { fetchAutenticado } from "./autenticacao";
import { API_URL } from "@/config/api";

export async function buscarProximaConsulta(): Promise<ProximaConsulta | null> {
  const response = await fetchAutenticado(`${API_URL}/consulta/proxima`);
  if (!response.ok) throw new Error("Erro ao buscar próxima consulta");
  if (response.status === 204) return null;
  return response.json(); 
}