import { PerfilNutricionista } from "./nutricionista/PerfilNutricionista.js";
export declare class Usuario {
    private uuid;
    private nome;
    private email;
    private senha_hash;
    private telefone;
    private foto;
    private perfilPaciente;
    private perfilResponsavel;
    private perfilNutricionista;
    private documentos;
    constructor(uuid: string, nome: string, email: string, senha_hash: string);
    getUuid(): string;
    getNome(): string;
    getEmail(): string;
    getPerfilNutricionista(): PerfilNutricionista;
    setPerfilNutricionista(perfilNutricionista: PerfilNutricionista): void;
}
