import {
  IsDateString,
  IsIn,
  IsInt,
  IsNumber,
  IsUUID,
  IsString,
} from 'class-validator';

export class GastoEnergeticoResumoDto {
  @IsUUID()
  uuid_paciente: string;

  @IsDateString()
  data_calculo: string;

  @IsNumber()
  peso_kg: number;

  @IsNumber()
  altura_cm: number;

  @IsInt()
  idade_anos: number;

  @IsIn(['M', 'F'])
  sexo_calculo: 'M' | 'F';

  @IsIn(['HarrisBenedict', 'MifflinStJeor'])
  metodo: string;

  @IsNumber()
  tmb_kcal: number;

  @IsString()
  nivel_atividade: string;

  @IsNumber()
  fator_atividade: number;

  @IsNumber()
  get_kcal: number;
}