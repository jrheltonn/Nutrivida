export class UsuarioDto {
    // classe de informacoes basicas que recebe o input do cadastro / login. Util para pedir na requisicao HTTP e, posteriormente,
    // completar com algum padrao criacional, nesse caso o builder
    private _nome: string;
    private _email: string;
    private _senha: string;

   get nome(): string {
        return this._nome;
    }

    get email(): string {
        return this._email;
    }

    get senha(): string {
        return this._senha;
    }
    
}