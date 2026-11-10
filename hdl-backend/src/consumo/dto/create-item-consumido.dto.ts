import { IsInt, IsNumber, IsPositive, Min } from "class-validator";

export class CreateItemConsumidoDto {
    @IsInt()
    @Min(1)
    id_alimento: number;

    @IsNumber()
    @IsPositive()
    quantidade_g: number;
}