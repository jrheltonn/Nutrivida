import { Documento } from "./documentos/Documento.js";
import { PerfilNutricionista } from "./nutricionista/PerfilNutricionista.js";
import { PerfilPaciente } from "./paciente/PerfilPaciente.js";
import { PerfilResponsavel } from "./responsavel/responsavel.entity.js";

// classe geral de modelo de usuario. Aqui, fiz uma composicao com os perfis para uma melhor adaptacao de caso de uso.

// TODO: criar getters e setters de todos os atributos + organizar 

export class Usuario {
    private _uuid: string;
    private _nome: string;
    private _email: string;
    private _senha_hash: string; // pesquisar sobre modulos de criptografia
    private _telefone: string;
    private _foto: any; // pesquisar sobre referencia para arquivos de foto (.png, .jpg, ...)
    private _perfilPaciente: PerfilPaciente;
    private _perfilResponsavel: PerfilResponsavel;
    private _perfilNutricionista: PerfilNutricionista;
    private _documentos: Documento[];

    constructor(uuid: string, nome: string, email: string, senha_hash: string) { // o constructor basico para a criacao dado um dto
        this._uuid = uuid;
        this._nome = nome;
        this._email = email;
        this._senha_hash = senha_hash;
    }

    get uuid() : string {
        return this._uuid;
    }
    get nome() : string {
        return this._nome;
    }
    get email(): string {
        return this._email;
    }
    get perfilNutricionista() : PerfilNutricionista{
        return this._perfilNutricionista;
    }

    set perfilNutricionista(perfilNutricionista : PerfilNutricionista) {
        this._perfilNutricionista = perfilNutricionista;
    }
}