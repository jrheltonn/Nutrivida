import { IsDateString, IsInt, IsOptional, IsString, IsUUID, Matches } from 'class-validator';

export class CreateConsultaDto {
  @IsDateString()
  data_consulta: string;

  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/, {
    message: 'O formato do horario_inicio deve ser HH:mm ou HH:mm:ss',
  })
  horario_inicio: string;

  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/, {
    message: 'O formato do horario_fim deve ser HH:mm ou HH:mm:ss',
  })
  horario_fim: string;

  @IsString()
  @IsOptional()
  local?: string;

  @IsUUID()
  uuid_paciente: string;

  @IsUUID()
  uuid_nutricionista: string;

  @IsInt()
  @IsOptional()
  id_responsavel?: number;
}