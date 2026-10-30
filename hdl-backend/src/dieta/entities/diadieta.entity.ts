import { IsInt, Max, Min } from "class-validator";
import { Refeicao } from "./refeicao.entity.js";

export class DiaDieta{
        id: string;
        dieta_id: string;
        @IsInt() @Min(1) @Max(7) dia_da_semana: number;
        refeicoes: Refeicao[];
}