import { IsNotEmpty } from "class-validator"
import { Meta } from "../../usuarios/enums/meta.enum.js"
import { Restricao } from "../../usuarios/enums/restricao.enum.js";
import { Preferencia } from "../../usuarios/enums/preferencias.enum.js";
import { PerfilPaciente } from "../../usuarios/entities/perfil-paciente.entity.js";

export class UpdatePacienteDto {
    @IsNotEmpty()
    data_nascimento : string
    
    @IsNotEmpty()
    meta: Meta

    restricoes: Restricao[];
    
    preferencias: Preferencia[];
    
    primeiro_acesso: boolean;

    uuid: string;

    constructor (paciente: PerfilPaciente, boolean_value: boolean) {
        this.data_nascimento = paciente.data_nascimento;
        this.meta = paciente.meta;
        this.restricoes = paciente.restricoes;
        this.preferencias = paciente.preferencias;
        this.uuid = paciente.uuid;
        this.primeiro_acesso = boolean_value;
    }
}