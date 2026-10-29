import { TIPO_REFEICAO } from "./tipo_refeicao.entity.js";
import { UnidadeRefeicao } from "./unidaderefeicao.entity.js";


export class Refeicao {
        id: string;
        dia_dieta_id: string;
        tipo: TIPO_REFEICAO;
        horario?: Date;
        local?: string;
        itens: UnidadeRefeicao[];
}