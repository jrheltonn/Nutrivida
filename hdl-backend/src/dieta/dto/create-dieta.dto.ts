import { IsString, IsNotEmpty, MaxLength, IsArray, ArrayMaxSize, IsUUID, IsOptional } from "class-validator"
import { CreateDiaDietaDto } from "./create-diadieta.dto.js"


export class CreateDietaDto {
        @IsUUID() pacienteId: string;
        @IsUUID() nutricionistaId: string;
        @IsString() @IsNotEmpty() @MaxLength(64) nome: string;
        @IsString() @IsOptional() descricao?: string;
        @IsArray() @ArrayMaxSize(7) dias: CreateDiaDietaDto[];
}