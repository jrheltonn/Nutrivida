import { IsString, IsNotEmpty, MaxLength, IsArray, ArrayMaxSize, MinLength } from "class-validator"
import { CreateDiaDietaDto } from "./create-diadieta.dto.js"


export class CreateDietaDto {
        @IsString() @IsNotEmpty() @MaxLength(64) nome: string;
        @IsArray() @ArrayMaxSize(7) dias: CreateDiaDietaDto[];
}