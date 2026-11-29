import { Usuario } from "../../usuarios/entities/usuario.entity.js";
import { CadastroDto } from "./cadastroDto.js";

export class UpdateUsuarioDto extends CadastroDto {
    telefone: string;
    foto: any;

    constructor(usuario: Usuario, senha: string) {
        super();
        this.nome = usuario.nome;
        this.senha = senha;
        this.email = usuario.email;
        this.uuid = usuario.uuid;
        this.telefone = usuario.telefone;
        this.foto = usuario.foto;
    }
}