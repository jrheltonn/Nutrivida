import { IsInt, IsNumber, IsPositive } from 'class-validator';

export class CreateSubstitutoRefeicaoDto {
  @IsInt()
  @IsPositive()
  alimentoId: number;

  @IsNumber()
  @IsPositive()
  quantidade: number;
}
