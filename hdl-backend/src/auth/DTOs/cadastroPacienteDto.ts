import { IsArray, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CadastroPacienteDto {
  @IsNotEmpty() @MinLength(3) @MaxLength(100) nome: string;
  @IsEmail() email: string;
  @IsString() data_nascimento: string; // formato da data AAAA-MM-DD
  @IsString() meta: string;
  @IsOptional() @IsNumber() peso_kg?: number;
  @IsOptional() @IsNumber() altura_cm?: number;
  @IsOptional() @IsNumber() cintura_cm?: number;
  @IsOptional() @IsNumber() quadril_cm?: number;
  @IsArray() @IsString({ each: true }) restricoes: string[]; // restrições + preferências
}