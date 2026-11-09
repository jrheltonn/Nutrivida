import { Optional } from "@nestjs/common";
import { IsString, Max, Min } from "class-validator";

// metadata apenas
export class UpdateDietaDto {
        @Optional()
        @IsString()
        @Min(1)
        @Max(64)
        nome?: string;
        @Optional()
        @IsString()
        descricao?: string;
}