import { IsArray, Min, Max, IsInt } from "class-validator";
import { CreateRefeicaoDto } from "./create-refeicao.dto.js";

export class CreateDiaDietaDto {
        @IsInt() @Min(1) @Max(7) diaDaSemana: number;
        @IsArray() refeicoes: CreateRefeicaoDto[];
}