import { Optional } from "@nestjs/common";
import { IsNumber, Min } from "class-validator";

export class UpdateMetasPacienteDto {
    @Optional()
    @IsNumber()
    @Min(0)
    caloriaMeta?: number

    @Optional()
    @IsNumber()
    @Min(0)
    carboMeta?: number

    @Optional()
    @IsNumber()
    @Min(0)    
    proteinaMeta?: number

    @Optional()
    @IsNumber()
    @Min(0)
    gorduraMeta?: number
    
    @IsOptional()
    @IsNumber({}, { message: 'A meta de hidratação deve ser um número em litros.' })
    @Min(0, { message: 'A meta de hidratação não pode ser negativa.' })
    @Max(99.999, {
        message: 'A meta de hidratação deve ser informada em litros (máximo 99.999 L).',
    })
    hidratacaoMeta?: number;
}