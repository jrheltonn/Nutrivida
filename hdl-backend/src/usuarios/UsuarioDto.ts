import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class UsuarioDto {
    // classe de informacoes basicas que recebe o input do cadastro / login. Util para pedir na requisicao HTTP e, posteriormente,
    // completar com algum padrao criacional, nesse caso o builder
    @IsNotEmpty()
    //private _nome: string;
    nome: string;
    @IsEmail()
    //private _email: string;
    email: string;

    @IsNotEmpty()
    @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres' })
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