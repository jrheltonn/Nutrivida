import { MedidasCorporais } from "./medidas-corporais.entity.js";
import { PerfilNutricionista } from "./perfil-nutricionista.entity.js";
import { Restricao } from "../enums/restricao-enum.js";
import { Meta } from "../enums/meta-enum.js";
import { Preferencia } from "../enums/preferencias-enum.js";

export class PerfilPaciente {
    uuid: string;
    nutricionista: PerfilNutricionista;
    medidasCorporais: MedidasCorporais;
    meta: Meta;
    data_nascimento: Date;
    restricoes: Restricao[];
    preferencias: Preferencia[];
}