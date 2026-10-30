import { IsOptional, IsString, Max, Min } from "class-validator";

// metadata apenas
export class UpdateDietaDto {
        @IsOptional()
        @IsString()
        @Min(1)
        @Max(64)
        nome?: string;

        @IsOptional()
        @IsString()
        descricao?: string
}