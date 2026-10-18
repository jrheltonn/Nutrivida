import { Usuario } from "../../usuarios/entities/usuario.entity.js";
import { TipoDocumento } from "./tipo-documento.entity.js";

export class Documento {
    private nutricionista: Usuario;
    private paciente: Usuario;
    private responsavel?: Usuario;
    private dataEmissao: Date;
    private arquivo: any; // referencia para o arquivo do documento. Depois, pesquisar sobre tipagem de pdfs
    private tipo: TipoDocumento;
}