import { IsAlpha, IsInt, IsNumber, IsPositive } from "class-validator";

export class CreateUnidadeRefeicaoDto {
        @IsInt() @IsPositive() alimento_id: number;
        @IsNumber() quantidade: number;
}