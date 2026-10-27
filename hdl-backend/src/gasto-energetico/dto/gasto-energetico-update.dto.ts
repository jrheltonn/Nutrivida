import {
  IsDateString, IsIn, IsInt, IsNumber, IsOptional, IsString, IsUUID,
} from 'class-validator';

export class GastoEnergeticoUpdateDto {
  @IsUUID()
  uuid_paciente: string;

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

  @IsOptional() @IsString()
  nivel_atividade?: string;

  @IsOptional() @IsNumber()
  fator_atividade?: number;

  // calculados pelo service
  @IsOptional() @IsDateString()
  data_calculo?: string;

  @IsOptional() @IsNumber()
  tmb_kcal?: number;

  @IsOptional() @IsNumber()
  get_kcal?: number;
}