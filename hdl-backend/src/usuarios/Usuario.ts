import { Documento } from "./documentos/Documento.js";
import { PerfilNutricionista } from "./nutricionista/PerfilNutricionista.js";
import { PerfilPaciente } from "./paciente/PerfilPaciente.js";
import { PerfilResponsavel } from "./responsavel/PerfilResponsavel.js";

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
}