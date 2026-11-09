import { IsDate, IsUUID } from "class-validator";

export class Consumo {
    @IsUUID() id_consumo: string;
    @IsDate() data_consumo: Date;
    horario: Date;
    dia_semana: string;
}
