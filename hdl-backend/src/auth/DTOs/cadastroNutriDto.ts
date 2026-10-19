
import { IsNotEmpty, IsString } from 'class-validator';
//import { UsuarioDto } from '../../../UsuarioDto.js';
import { CadastroDto } from './cadastroDto.js';
import { IsCrn } from '../decorators/IsCrn.js'


export class CadastroNutricionistaDto extends CadastroDto {
    @IsString()
    @IsNotEmpty({ message: 'O CRN é obrigatório' })
    @IsCrn()
    crn: string;
}