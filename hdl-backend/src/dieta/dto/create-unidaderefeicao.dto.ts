import { IsAlpha, IsInt, IsNumber, IsPositive } from "class-validator";

export class CreateUnidadeRefeicaoDto {
        @IsInt() @IsPositive() alimentoId: number;
        @IsNumber() quantidade: number;
        @IsAlpha() unidade: string;
}