import { Injectable } from "@nestjs/common";
import { PerfilNutricionista } from "../nutricionista/PerfilNutricionista.js";
import { PerfilPaciente } from "../paciente/PerfilPaciente.js";
import { Usuario } from "../usuario.entity.js";
import { LoginDto } from "./auth/DTOs/LoginDto.js";
import { CRUDUsuario } from "./crud-usuarios.service.js";

// interface que utiliza o padrao de projeto builder para construir gradativamente um usuario.
// A principio, a interface terah duas classes de implementacao, uma para cadastro e outra para login.

// obs: na estrutura do nest, penso em considerar o builder como um service por si soh, e nao coloca-lo num service separado,
// visto que isso adiciona uma camada de abstracao meio q inutil

// TODO: terminar implementacao das funcoes para outros casos de usuario
// TODO: implementar outra classe para construcao da sessao do usuario ao efetuar login
// TODO (talvez...): com o desenvolvimento da interface, eh possivel que um factory seja necessario
// TODO: agora, o builder deverah receber uma query pura do pg e transformar em um objeto

// obs: so adicionei as promises para, mais tarde, fazer a verificacao de usuario no procedimento pai

@Injectable()
export class UsuarioBuilder {
    // Vi uma demonstracao do padrao builder e eh sugerivel que, ao inves de usar metodos e atributos estaticos, criemos uma instancia
    // do builder, para controlar onde e quando a criacao de objetos serah feita
    constructor(private crudUsuarioService: CRUDUsuario) {};

    private usuarioFinal: Usuario;

    async buildUsuario(data: LoginDto) {
        const result = await this.crudUsuarioService.read(data);

        try {
            let queryObject = JSON.parse(JSON.stringify(result));
            Object.assign(this.usuarioFinal, queryObject)

        } catch (error) {
            console.log('Houve algum erro ao construir o objeto do usuário');
        }
    }

    async buildNutricionista() {
        const result = await this.crudUsuarioService.readNutri(this.usuarioFinal.uuid);

        try {
            let queryObject = JSON.parse(JSON.stringify(result));
            Object.assign(this.usuarioFinal.perfilNutricionista, queryObject)
        } catch (error) {
            console.log('Houve algum erro ao construir o objeto do nutricionista');
        }
    }

    buildPaciente(altura: number, peso: number) {
        const perfilPaciente = new PerfilPaciente();
    }

    buildResponsavel(usuario: Usuario) {
        return false;
    }

    getUsuario(): Usuario {
        return this.usuarioFinal;
    }

}



