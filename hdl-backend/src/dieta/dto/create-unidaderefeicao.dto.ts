import {
  IsAlpha,
  IsInt,
  IsNumber,
  IsPositive,
  IsArray,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateSubstitutoRefeicaoDto } from './create-substituto-refeicao.dto.js';
export class CreateUnidadeRefeicaoDto {
  @IsInt() @IsPositive() alimento_id: number;
  @IsNumber() @IsPositive() quantidade: number;
  @IsAlpha() unidade: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSubstitutoRefeicaoDto)
  substitutos?: CreateSubstitutoRefeicaoDto[];
}
