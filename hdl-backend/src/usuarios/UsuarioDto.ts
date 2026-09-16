export class UsuarioDto {
    // classe de informacoes basicas que recebe o input do cadastro / login. Util para pedir na requisicao HTTP e, posteriormente,
    // completar com algum padrao criacional, nesse caso o builder
    nome: string;
    email: string;
    senha: string;
}