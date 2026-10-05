import { DiaDieta } from "./diadieta.entity.js";

export class Dieta {
        id: string;
        pacienteId: string;
        nome: string;
        dias: DiaDieta[]; //dias da semana presentes na dieta
}