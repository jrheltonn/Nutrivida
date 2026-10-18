import { IsIn, IsInt, IsNumber, IsUUID } from 'class-validator';

export class GastoEnergeticoDto {
  @IsUUID() uuid_paciente: string;
  @IsNumber() peso_kg: number;
  @IsNumber() altura_cm: number;
  @IsInt() idade_anos: number;
  @IsIn(['M', 'F']) sexo_calculo: 'M' | 'F';
  @IsIn(['HarrisBenedict', 'MifflinStJeor']) metodo: string;
}
