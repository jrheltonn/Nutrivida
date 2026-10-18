import { MedidasCorporais } from "./medidas-corporais.entity.js";
import { PerfilNutricionista } from "./perfil-nutricionista.entity.js";
import { Restricoes } from "./restricoes.entity.js";

export class PerfilPaciente {
    private uuid: string;
    private altura: number;
    private peso: number;
    private nutricionista: PerfilNutricionista;
    private medidasCorporais: MedidasCorporais;
    private restricoes: Restricoes[];

}