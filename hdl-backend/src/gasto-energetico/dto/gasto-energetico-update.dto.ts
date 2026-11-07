import { IsDateString, IsIn, IsInt, IsNumber, IsUUID, IsString, IsOptional, } from 'class-validator';

export class GastoEnergeticoUpdateDto {
  @IsUUID()
  uuid_paciente: string;

  @IsOptional() @IsDateString()
  data_calculo?: string;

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

  @IsOptional() @IsNumber()
  nivel_atividade?: string;

  @IsOptional() @IsNumber()
  fator_atividade?: number;

  @IsOptional() @IsNumber()
  tmb_kcal: number;

  @IsOptional() @IsNumber()
  get_kcal: number;
}