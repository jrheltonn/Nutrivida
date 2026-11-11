import { SubstitutoRefeicao } from './substituto-refeicao.entity.js';
export class UnidadeRefeicao {
  id: string;
  refeicaoId: string;
  alimentoId: number;
  quantidade: number;
  unidade: string; //placeholder ateh um sistema de unidade ser adicionado ao alimento (mL, gramas, etc) para que a unidade canonica do alimento seja usado
  substitutos: SubstitutoRefeicao[] = [];
}
