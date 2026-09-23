import { IsEmail, IsNotEmpty, IsString, IsStrongPassword, MaxLength, MinLength } from "class-validator";

export class CadastroDto {
    // classe de informacoes basicas que recebe o input do cadastro / login. Util para pedir na requisicao HTTP e, posteriormente,
    // completar com algum padrao criacional, nesse caso o builder
    @IsNotEmpty( { message: 'O nome não pode ser vazio' })
    @MaxLength(100, { message: 'O nome não pode ter mais de 100 caracteres' })
    @MinLength(3, { message: 'O nome deve ter pelo menos 3 caracteres' })
    //private _nome: string;
    nome: string;

    @IsNotEmpty( { message: 'O email é obrigatório' })
    @MaxLength(100, { message: 'O email não pode ter mais de 100 caracteres' })
    @MinLength(5, { message: 'O email deve ter pelo menos 5 caracteres' })
    @IsEmail( )
    //private _email: string;
    email: string;

    @IsString( { message: 'A senha deve ser uma string' })
    @IsNotEmpty({ message: 'A senha não pode ser vazia' })
    @MaxLength(50, { message: 'A senha não pode ter mais de 50 caracteres' })
    @IsStrongPassword({
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
    }, {
        message: 'A senha é muito fraca. Ela precisa ter pelo menos 8 caracteres, incluindo letras maiúsculas, minúsculas, números e símbolos.'
    })
    //private _senha: string;
    senha: string;
   /* get nome(): string {
        return this._nome;
    }

    get email(): string {
        return this._email;
    }

    get senha(): string {
        return this._senha;
    }
    */
}