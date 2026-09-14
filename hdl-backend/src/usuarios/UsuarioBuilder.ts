import { Usuario } from "./Usuario.js";
import { UsuarioDto } from "./UsuarioDto.js";

export class UsuarioBuilder {
    public buildUsuarioBasico(usuarioDto: UsuarioDto): boolean {
        
        return true;
    } 

    public buildNutricionista(usuario: Usuario): boolean {
        return true;
    }

    public buildPaciente(usuario: Usuario): boolean {
        return true;
    }

    public buildResponsavel(usuario: Usuario): boolean {
        return true;
    }
}