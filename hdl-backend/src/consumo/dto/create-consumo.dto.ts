import { Type } from "class-transformer";
import { IsArray, IsDateString, IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID, ValidateNested } from "class-validator";
import { CreateItemConsumidoDto } from "./create-item-consumido.dto.js";

export enum DiaSemana {
    SEGUNDA = "SEGUNDA",
    TERCA = "TERCA",
    QUARTA = "QUARTA",
    QUINTA = "QUINTA",
    SEXTA = "SEXTA",
    SABADO = "SABADO",
    DOMINGO = "DOMINGO",
}

export class CreateConsumoDto {

    @IsDateString()
    @IsNotEmpty()
    data_consumo: string;

    @IsOptional()
    @IsString()
    horario?: string;

    @IsOptional()
    @IsEnum(DiaSemana)
    dia_semana?: DiaSemana;

    @IsOptional()
    @IsUUID()
    id_refeicao?: string;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateItemConsumidoDto)
    itens: CreateItemConsumidoDto[];

}
