import { Usuario } from "../Usuario.js";
import { UsuarioDto } from "../UsuarioDto.js";
interface UsuarioBuilder {
    buildUsuario(usuarioDto: UsuarioDto): void;
    buildNutricionista(crn: string): void;
    buildPaciente(usuario: Usuario): boolean;
    buildResponsavel(usuario: Usuario): boolean;
    getUsuario(): Usuario;
}
export declare class UsuarioBuilderCadastro implements UsuarioBuilder {
    private usuarioFinal;
    buildUsuario(usuarioDto: UsuarioDto): void;
    buildNutricionista(crn: string): void;
    buildPaciente(usuario: Usuario): boolean;
    buildResponsavel(usuario: Usuario): boolean;
    getUsuario(): Usuario;
}
export {};
