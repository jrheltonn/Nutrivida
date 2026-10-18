import { PerfilPaciente } from "../entities/perfil-paciente.entity.js";

export class PerfilNutricionista {
    private _uuid: string;
    private _crn: string;
    private _especialidades: string[];
    private _pacientes: PerfilPaciente[];

    constructor(uuid : string, crn : string) {
        this._uuid = uuid;
        this._crn = crn;
    }

    get crn() : string {
        return this._crn;
    }
}