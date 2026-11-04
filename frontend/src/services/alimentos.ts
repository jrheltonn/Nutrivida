import { fetchAutenticado } from "./autenticacao";
import { API_URL } from "@/config/api";

export type AlimentoBanco = {
  id_alimento: number;
  descricao: string;
  energia_kcal: number;
  proteina_g: number;
  carboidratos_g: number;
  lipidios_g: number;
};
//Servidor local que tem os alimentos da tabela taco
const ALIMENTOS_API_URL = `${API_URL}/alimento`;
//FunÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o assincrona pq precisa de uma requisiÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o de rede
export async function buscarAlimentos(): Promise<AlimentoBanco[]> {
  const response = await fetchAutenticado(ALIMENTOS_API_URL); //Fetch faz o http GET e await espera a resposta
  //Se a resposta tiver um cÃƒÆ’Ã‚Â³digo diferente de OK, ele lanÃƒÆ’Ã‚Â§a um erro
  if (!response.ok) {
    throw new Error("Erro ao buscar alimentos");
  }
  //Converte de json para um objeto  Java  Script
  return response.json();
}
