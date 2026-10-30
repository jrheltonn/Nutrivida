import { TIPO_REFEICAO } from "./tipo_refeicao.entity.js";
import { UnidadeRefeicao } from "./unidaderefeicao.entity.js";


export class Refeicao {
        id: string;
        diaDietaId: string;
        tipo: TIPO_REFEICAO;
        itens: UnidadeRefeicao[];
}