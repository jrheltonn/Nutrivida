import { IsArray, IsEnum, IsOptional, IsString } from 'class-validator';
import { TIPO_REFEICAO } from '../entities/tipo_refeicao.entity.js';
import { CreateUnidadeRefeicaoDto } from './create-unidaderefeicao.dto.js';
import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { Matches } from 'class-validator';

export class CreateRefeicaoDto {
  @IsEnum(TIPO_REFEICAO) tipo: TIPO_REFEICAO;
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateUnidadeRefeicaoDto)
  itens: CreateUnidadeRefeicaoDto[];
  @IsOptional()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: 'O horário deve estar no formato HH:mm',
  })
  horario?: string;
}
