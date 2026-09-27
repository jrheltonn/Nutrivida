
import { IsNotEmpty, IsString } from 'class-validator';
//import { UsuarioDto } from '../../../UsuarioDto.js';
import { CadastroDto } from './cadastroDto.js';
import { IsCrn } from '../decorators/IsCrn.js'

//precisa alterar aqui para colocar o CRN de acordo com padrão

export class CadastroNutricionistaDto extends CadastroDto {
    @IsString()
    @IsNotEmpty({ message: 'O CRN é obrigatório' })
    @IsCrn
    crn: string;

    constructor (crn: string) {
        super();
        this.crn = crn;
    }
}