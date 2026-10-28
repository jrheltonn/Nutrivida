import { fetchAutenticado } from "./autenticacao";

export type AlimentoBanco = {
  id_alimento: number;
  descricao: string;
  energia_kcal: number;
  proteina_g: number;
  carboidratos_g: number;
  lipidios_g: number;
};
//Servidor local que tem os alimentos da tabela taco
const API_URL = "http://localhost:3000/alimento";
//Função assincrona pq precisa de uma requisição de rede
export async function buscarAlimentos(): Promise<AlimentoBanco[]> {
  const response = await fetchAutenticado(API_URL); //Fetch faz o http GET e await espera a resposta
  //Se a resposta tiver um código diferente de OK, ele lança um erro
  if (!response.ok) {
    throw new Error("Erro ao buscar alimentos");
  }
  //Converte de json para um objeto  Java  Script
  return response.json();
}
