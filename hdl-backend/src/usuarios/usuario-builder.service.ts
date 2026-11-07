import { Injectable } from "@nestjs/common";
import { PerfilPaciente } from "./entities/perfil-paciente.entity.js";
import { Usuario } from "./entities/usuario.entity.js";
import { LoginDto } from "../auth/DTOs/LoginDto.js";
import { CRUDUsuario } from "./crud-usuarios.service.js";
import { PerfilNutricionista } from "./entities/perfil-nutricionista.entity.js";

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
    private usuarioFinal: Usuario;
    constructor(private crudUsuarioService: CRUDUsuario) {};
  // faz a construção com os dados vindo da base de dados
    iniciar(dadosBase: any): this {
        this.usuarioFinal = new Usuario(
            dadosBase.uuid, 
            dadosBase.nome, 
            dadosBase.email, 
            dadosBase.senhaHash
        );
        return this;
    }

    async buildUsuario(data: LoginDto) {
        const result = await this.crudUsuarioService.read(data);

        try {
            let queryObject = JSON.parse(JSON.stringify(result));
            Object.assign(this.usuarioFinal, queryObject)

        } catch (error) {
            console.log('Houve algum erro ao construir o objeto do usuário');
        }
    }
  //anexa os dados da nutricionista se existir
    async buildNutricionista(): Promise<this> {
        const result: any = await this.crudUsuarioService.readNutriById(this.usuarioFinal.uuid);
        if (result && result.length > 0) {
            const nutri = result[0];
            this.usuarioFinal.perfilNutricionista = new PerfilNutricionista(nutri.uuid, nutri.crn);
        }
        return this;
    }

    async buildPaciente() {
        const result = await this.crudUsuarioService.readPaciente(this.usuarioFinal.uuid);

        try {
            let queryObject : PerfilPaciente = JSON.parse(JSON.stringify(result));
            this.usuarioFinal.perfilPaciente = queryObject;

        } catch (error) {
            console.log('Houve algum erro ao construir o objeto do usuário');
        }
    }

    buildResponsavel(usuario: Usuario) {
        return false;
    }

    getUsuario(): Usuario {
        return this.usuarioFinal;
    }

}



