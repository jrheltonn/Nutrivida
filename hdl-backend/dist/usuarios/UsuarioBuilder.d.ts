import { Usuario } from "./Usuario.js";
import { UsuarioDto } from "./UsuarioDto.js";
export declare class UsuarioBuilder {
    buildUsuarioBasico(usuarioDto: UsuarioDto): boolean;
    buildNutricionista(usuario: Usuario): boolean;
    buildPaciente(usuario: Usuario): boolean;
    buildResponsavel(usuario: Usuario): boolean;
}
