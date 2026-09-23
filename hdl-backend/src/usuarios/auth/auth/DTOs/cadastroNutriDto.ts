
import { IsNotEmpty, IsString } from 'class-validator';
//import { UsuarioDto } from '../../../UsuarioDto.js';
import { CadastroDto } from './cadastroDto.js';

//precisa alterar aqui para colocar o CRN de acordo com padrão

export class CadastroNutricionistaDto extends CadastroDto {
    @IsString()
    @IsNotEmpty({ message: 'O CRN é obrigatório' })
    crn: string;
}