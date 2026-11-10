export interface Paciente {
  nome: string;
  icone: string;
}

export interface RegistroPeso {
  peso: number;
  data: string;
}

export interface Refeicao {
  tipo: string;
  carbo: number;
  proteina: number;
  gordura: number;
  caloria: number;
}

export interface Hidratacao {
  hidratacao: number;
}

export interface Plano {
  carboMeta: number;
  proteinaMeta: number;
  gorduraMeta: number;
  caloriaMeta: number;
  hidratacaoMeta: number;
}

export interface ProximaConsulta {
  nomeNutri: string;
  crn: string;
  iconeNutri: string;
  horario: string;
  dia: string;
  mes: string;
  ano: string;
}