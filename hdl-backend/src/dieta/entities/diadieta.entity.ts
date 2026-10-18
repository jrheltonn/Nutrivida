import { IsInt, Max, Min } from "class-validator";
import { Refeicao } from "./refeicao.entity.js";

export class DiaDieta{
        id: string;
        dietaId: string;
        @IsInt() @Min(1) @Max(7) diaDaSemana: number;
        refeicoes: Refeicao[];
}