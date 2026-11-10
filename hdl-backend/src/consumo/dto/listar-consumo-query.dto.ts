import { IsDateString } from "class-validator";

export class ListarConsumoQueryDto {
    @IsDateString()
    data: string;
}
