//Tipos que seram utilizados no arquivo JSON para salvar a dieta

//Dia da semana
export type DiaDaSemana =
  | "Segunda"
  | "Terça"
  | "Quarta"
  | "Quinta"
  | "Sexta"
  | "Sábado"
  | "Domingo";
//Como o alimento é salvo - seu id, nome, quantidade e seus substitutos
export type AlimentoPlano = {
  id: number;
  nome: string;
  quantidade: number;
  kcal?: number;
  proteina?: number;
  carb?: number;
  gordura?: number;
  substitutos: SubstitutoPlano[];
};
//Como os alimentos substitutos são salvos -  seu id, nome e quantidade
export type SubstitutoPlano = {
  id: number;
  nome: string;
  quantidade: number;
  kcal?: number;
  proteina?: number;
  carb?: number;
  gordura?: number;
};
//As refeições armazenam o horario e os alimentos
export type RefeicaoPlano = {
  horario: string;
  alimentos: AlimentoPlano[];
};
//Tipo de refeição
export type TipoRefeicao =
  | "cafe_da_manha"
  | "brunch"
  | "almoco"
  | "lanche_tarde"
  | "jantar"
  | "lanche_noite"
  | "ceia";
//Plano semanal guarda: id, dia da semana e as refeições
export type PlanoSemanal = {
  id: string;
  dietaId?: string;
  dias: DiaDaSemana[];
  refeicoes: Partial<Record<TipoRefeicao, RefeicaoPlano>>;
};
//Dieta guarda: id do paciente e os planos semanais
export type ConfiguracaoDieta = {
  paciente_id: number;
  configuracoes: PlanoSemanal[];
};
