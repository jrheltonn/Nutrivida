import { IsIn, IsInt, IsNumber, IsOptional, IsString } from 'class-validator';

export class GastoEnergeticoDto {
  @IsNumber() peso_kg: number;
  @IsNumber() altura_cm: number;
  @IsInt() idade_anos: number;
  @IsIn(['M', 'F']) sexo_calculo: 'M' | 'F';
  @IsIn(['HarrisBenedict', 'MifflinStJeor']) metodo: string;
  @IsIn(['Sedentário', 'Leve', 'Moderado', 'Intenso', 'Muito intenso'])
  nivel_atividade: string;
  @IsOptional()
  @IsString()
  observacoes?: string;
}
