import { Documento } from "./documentos/Documento.js";
import { PerfilNutricionista } from "./nutricionista/PerfilNutricionista.js";
import { PerfilPaciente } from "./paciente/PerfilPaciente.js";
import { PerfilResponsavel } from "./responsavel/PerfilResponsavel.js";

// classe geral de modelo de usuario. Aqui, fiz uma composicao com os perfis para uma melhor adaptacao de caso de uso.

// TODO: criar getters e setters de todos os atributos + organizar 

export class Usuario {
    private uuid: string;
    private nome: string;
    private email: string;
    private senha_hash: string; // pesquisar sobre modulos de criptografia
    private telefone: string;
    private foto: any; // pesquisar sobre referencia para arquivos de foto (.png, .jpg, ...)
    private perfilPaciente: PerfilPaciente;
    private perfilResponsavel: PerfilResponsavel;
    private perfilNutricionista: PerfilNutricionista;
    private documentos: Documento[];

    constructor(uuid: string, nome: string, email: string, senha_hash: string) { // o constructor basico para a criacao dado um dto
        this.uuid = uuid;
        this.nome = nome;
        this.email = email;
        this.senha_hash = senha_hash;
    }

    getUuid() : string {
        return this.uuid;
    }
    getNome() : string {
        return this.nome;
    }
    getEmail(): string {
        return this.email;
    }
    getPerfilNutricionista() : PerfilNutricionista{
        return this.perfilNutricionista;
    }

    setPerfilNutricionista(perfilNutricionista : PerfilNutricionista) {
        this.perfilNutricionista = perfilNutricionista;
    }
}