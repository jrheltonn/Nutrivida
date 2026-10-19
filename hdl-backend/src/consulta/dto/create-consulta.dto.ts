import { IsDateString, IsNumber, IsString } from 'class-validator'

export class CreateConsultaDto {
    /*@IsNumber()
    id: number;*/

    @IsString()
    paciente: string;

    @IsString()
    nutricionista: string;

    @IsDateString()
    data: string;

    @IsString()
    status: string;
}
