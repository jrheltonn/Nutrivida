import { Documento } from "../../documentos/entities/documento.entity.js";
import { PerfilNutricionista } from "./perfil-nutricionista.entity.js";
import { PerfilPaciente } from "./perfil-paciente.entity.js";
import { PerfilResponsavel } from "./responsavel.entity.js";

// classe geral de modelo de usuario. Aqui, fiz uma composicao com os perfis para uma melhor adaptacao de caso de uso.

// TODO: criar getters e setters de todos os atributos + organizar 

export class Usuario {
     uuid: string;
     nome: string;
     email: string;
     senha_hash: string; // pesquisar sobre modulos de criptografia
     telefone: string;
     foto: any; // pesquisar sobre referencia para arquivos de foto (.png, .jpg, ...)
     perfilPaciente?: PerfilPaciente;
     perfilResponsavel: PerfilResponsavel;
     perfilNutricionista?: PerfilNutricionista;
     documentos: Documento[];

    constructor(uuid: string, nome: string, email: string, senhahash: string) { // o constructor basico para a criacao dado um dto
        this.uuid = uuid;
        this.nome = nome;
        this.email = email;
        this.senha_hash = senhahash;
    }
}