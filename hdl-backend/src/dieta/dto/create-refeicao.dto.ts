import { IsArray, IsEnum } from "class-validator";
import { TIPO_REFEICAO } from "../entities/tipo_refeicao.entity.js";
import { CreateUnidadeRefeicaoDto } from "./create-unidaderefeicao.dto.js";

export class CreateRefeicaoDto {
        @IsEnum(TIPO_REFEICAO) tipo: TIPO_REFEICAO;
        @IsArray() itens: CreateUnidadeRefeicaoDto[];
}