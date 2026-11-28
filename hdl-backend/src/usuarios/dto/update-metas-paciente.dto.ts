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

    @Optional()
    @IsNumber()
    @Min(0)
    hidratacaoMeta?: number
}