import { MedidasCorporais } from "./medidas-corporais.entity.js";
import { PerfilNutricionista } from "./perfil-nutricionista.entity.js";
import { Restricao } from "../enums/restricao.enum.js";
import { Meta } from "../enums/meta.enum.js";
import { Preferencia } from "../enums/preferencias.enum.js";

export class PerfilPaciente {
    uuid: string;
    uuid_nutricionista: string;
    meta: Meta;
    data_nascimento: string;
    restricoes: Restricao[];
    preferencias: Preferencia[];
    primeiro_acesso: boolean;
}