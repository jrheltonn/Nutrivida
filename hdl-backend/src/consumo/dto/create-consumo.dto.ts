import { Type } from "class-transformer";
import {
    ArrayMinSize,
    IsArray,
    IsDateString,
    IsEnum,
    IsOptional,
    IsString,
    ValidateNested,
} from "class-validator";
import { CreateItemConsumidoDto } from "./create-item-consumido.dto.js";

export enum TipoRefeicao {
    CAFE_DA_MANHA = "cafe_da_manha",
    ALMOCO = "almoco",
    LANCHE = "lanche",
    JANTAR = "jantar",
}

export class CreateConsumoDto {
    @IsDateString()
    data_consumo: string;

    @IsOptional()
    @IsString()
    horario?: string;

    @IsEnum(TipoRefeicao)
    tipo_refeicao: TipoRefeicao;

    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => CreateItemConsumidoDto)
    itens: CreateItemConsumidoDto[];
}
