import { PerfilNutricionista } from "../nutricionista/PerfilNutricionista.js";
import { MedidasCorporais } from "./MedidasCorporais.js";
import { Restricoes } from "./Restricoes.js";

export class PerfilPaciente {
    private uuid: string;
    private altura: number;
    private peso: number;
    private nutricionista: PerfilNutricionista;
    private medidasCorporais: MedidasCorporais;
    private restricoes: Restricoes[];

}