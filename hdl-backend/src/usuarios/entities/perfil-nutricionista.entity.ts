import { PerfilPaciente } from "./perfil-paciente.entity.js";

export class PerfilNutricionista {
    uuid: string;
    crn: string;
    especialidades: string[];
    pacientes: PerfilPaciente[];

    constructor(uuid : string, crn : string) {
        this.uuid = uuid;
        this.crn = crn;
    }
}