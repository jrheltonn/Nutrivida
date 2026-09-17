import { PerfilPaciente } from "../paciente/PerfilPaciente.js";

export class PerfilNutricionista {
    private uuid: string;
    private crn: string;
    private especialidades: string[];
    private pacientes: PerfilPaciente[];

    constructor(uuid : string, crn : string) {
        this.uuid = uuid;
        this.crn = crn;
    }

    getCrn() : string {
        return this.crn;
    }
}