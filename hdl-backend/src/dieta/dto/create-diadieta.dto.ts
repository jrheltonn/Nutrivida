import { IsArray, Min, Max, IsInt } from 'class-validator';
import { CreateRefeicaoDto } from './create-refeicao.dto.js';
import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDiaDietaDto {
  @IsInt() @Min(1) @Max(7) dia_da_semana: number;
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateRefeicaoDto)
  refeicoes: CreateRefeicaoDto[];
}
