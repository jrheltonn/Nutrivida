import { IsString, IsNotEmpty, MaxLength, IsArray, ArrayMaxSize, MinLength, IsOptional } from "class-validator"
import { CreateDiaDietaDto } from "./create-diadieta.dto.js"


export class CreateDietaDto {
        @IsString() @IsNotEmpty() @MaxLength(64) nome: string;
        @IsOptional() @IsString() descricao?: string;
        @IsArray() @ArrayMaxSize(7) dias: CreateDiaDietaDto[];
        @IsString() @IsNotEmpty() uuid_nutricionista: string;
}