export type AlimentoCatalogo = {
  id: number;
  nome: string;
  kcal: number;
  proteina: number;
  carb: number;
  gordura: number;
};

export type AlimentoRefeicao = AlimentoCatalogo & {
  quantidade: number;
};

export type SubstitutoRefeicao = AlimentoRefeicao;
