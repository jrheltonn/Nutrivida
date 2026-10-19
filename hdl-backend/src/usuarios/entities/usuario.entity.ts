import { Documento } from "../../documentos/entities/documento.entity.js";
import { PerfilNutricionista } from "./perfil-nutricionista.entity.js";
import { PerfilPaciente } from "./perfil-paciente.entity.js";
import { PerfilResponsavel } from "./responsavel.entity.js";

// classe geral de modelo de usuario. Aqui, fiz uma composicao com os perfis para uma melhor adaptacao de caso de uso.

// TODO: criar getters e setters de todos os atributos + organizar 

export class Usuario {
    private _uuid: string;
    private _nome: string;
    private _email: string;
    private _senhaHash: string; // pesquisar sobre modulos de criptografia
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
        this._senhaHash = senha_hash;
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
    get senhaHash(): string {
        return this._senhaHash;
    }
    get telefone(): string {
        return this._telefone;
    }
    get foto(): any {
        return this._foto;
    }
    get perfilNutricionista(): PerfilNutricionista{
        return this._perfilNutricionista;
    }
    get perfilPaciente(): PerfilPaciente{
        return this._perfilPaciente;
    }
    get perfilResponsavel(): PerfilResponsavel {
        return this._perfilResponsavel;
    }
    get documentos(): Documento[] {
        return this._documentos;
    }

    set uuid(uuid: string) {
        this._uuid = uuid;
    }
    set nome(nome: string) {
        this._nome = nome;
    }
    set email(email: string) {
        this._email = email;
    }
    set senhaHash(senhaHash: string) {
        this._senhaHash = senhaHash
    }
    set telefone(telefone: string) {
        this._telefone = telefone;
    }
    set foto(foto: any){
        this._foto = foto;
    }
    set perfilNutricionista(perfilNutricionista : PerfilNutricionista) {
        this._perfilNutricionista = perfilNutricionista;
    }
    set perfilPaciente(perfilPaciente: PerfilPaciente){
        this._perfilPaciente = perfilPaciente;
    }
    set perfilResponsavel(perfilResponsavel: PerfilResponsavel) {
        this._perfilResponsavel = perfilResponsavel;
    }
    set documentos(documentos: Documento[]) {
        this._documentos = documentos;
    }
}