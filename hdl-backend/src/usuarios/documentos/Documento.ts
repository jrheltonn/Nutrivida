import { Usuario } from "../usuario.entity.js";
import { TipoDocumento } from "./TipoDocumento.js";

export class Documento {
    private nutricionista: Usuario;
    private paciente: Usuario;
    private responsavel?: Usuario;
    private dataEmissao: Date;
    private arquivo: any; // referencia para o arquivo do documento. Depois, pesquisar sobre tipagem de pdfs
    private tipo: TipoDocumento;
}