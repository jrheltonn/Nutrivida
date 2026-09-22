import { Injectable } from "@nestjs/common";
import { PerfilNutricionista } from "../nutricionista/PerfilNutricionista.js";
import { PerfilPaciente } from "../paciente/PerfilPaciente.js";
import { Usuario } from "../Usuario.js";
import { UsuarioDto } from "../UsuarioDto.js";
import { v4 as uuidv4 } from 'uuid';

// interface que utiliza o padrao de projeto builder para construir gradativamente um usuario.
// A principio, a interface terah duas classes de implementacao, uma para cadastro e outra para login.

// obs: na estrutura do nest, penso em considerar o builder como um service por si soh, e nao coloca-lo num service separado,
// visto que isso adiciona uma camada de abstracao meio q inutil

// TODO: terminar implementacao das funcoes para outros casos de usuario
// TODO: implementar outra classe para construcao da sessao do usuario ao efetuar login
// TODO (talvez...): com o desenvolvimento da interface, eh possivel que um factory seja necessario

// obs: so adicionei as promises para, mais tarde, fazer a verificacao de usuario no procedimento pai

interface UsuarioBuilder {
    buildUsuario(usuarioDto: UsuarioDto): Promise<Usuario>;
    buildNutricionista(crn: string): Promise<Usuario>;
    buildPaciente(altura: number, peso: number): Promise<Usuario>;
    buildResponsavel(usuario: Usuario): void;
    getUsuario(): Usuario;
}

@Injectable()
export class UsuarioBuilderCadastro implements UsuarioBuilder {
    // Vi uma demonstracao do padrao builder e eh sugerivel que, ao inves de usar metodos e atributos estaticos, criemos uma instancia
    // do builder, para controlar onde e quando a criacao de objetos serah feita

    private usuarioFinal: Usuario;

    async buildUsuario(usuarioDto: UsuarioDto): Promise<Usuario> {
        let idUsuario:string = uuidv4(); // funcao para gerar um uuid v4 (aleatorio)
        // obs: nao achei que fosse necessario criar uma interface soh para o uuidv4, provavelmente serah a unica versao utilizada

        this.usuarioFinal = new Usuario(idUsuario, usuarioDto.nome, usuarioDto.email, usuarioDto.senha); // constructor para o usuario basico
        return this.usuarioFinal;
    }

    async buildNutricionista(crn: string): Promise<Usuario> {
        const perfilNutricionista = new PerfilNutricionista(this.usuarioFinal.getUuid(), crn);
        this.usuarioFinal.setPerfilNutricionista(perfilNutricionista);
        return this.usuarioFinal;
    }

    async buildPaciente(altura: number, peso: number): Promise<Usuario> {
        const perfilPaciente = new PerfilPaciente();
        return this.usuarioFinal;
    }

    async buildResponsavel(usuario: Usuario) {
        return false;
    }

    getUsuario(): Usuario {
        return this.usuarioFinal;
    }
}

// export class UsuarioBuilderLogin implements UsuarioBuilder {}

