import { IsString, IsNumber } from 'class-validator';
export class CreateAlimentoDto {
  @IsNumber() numero_alimento: number;  //id
  @IsString() descricao: string;

  //Adicione somente os atributos que serão recebidos na requisição de criação/transferência de um alimento.
  //A exemplo, caso Alimento tenha Zinco, mas ele não é usado em nenhum cálculo da Dieta, então não há necessidade de o declarar nessa classe DTO.

}
