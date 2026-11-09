import { DiaDieta } from "./diadieta.entity.js";

export class Dieta {
        id: string;
        uuid_paciente: string;
        uuid_nutricionista: string
        nome: string;
        descricao: string;
        dias: DiaDieta[]; //dias da semana presentes na dieta
}