import { IsNotEmpty, IsNumber } from "class-validator";
import { CadastroDto } from "./cadastroDto.js";
import { Meta } from "../../usuarios/enums/meta.enum.js";
import { Restricao } from "../../usuarios/enums/restricao.enum.js";
import { Preferencia } from "../../usuarios/enums/preferencias.enum.js";


export class CadastroPacienteDto extends CadastroDto {
    @IsNotEmpty()
    data_nascimento : string

    @IsNotEmpty()
    meta: Meta

    @IsNotEmpty()
    @IsNumber()
    peso_kg: number

    @IsNotEmpty()
    @IsNumber()
    altura_cm: number

    @IsNotEmpty()
    @IsNumber()
    cintura_cm: number

    @IsNotEmpty()
    @IsNumber()
    quadril_cm: number

    @IsNotEmpty()
    @IsNumber()
    gordura_percentual: number

    restricoes: Restricao[];

    preferencias: Preferencia[];

    primeiro_acesso: boolean = true;
}

export function geraSenha(data: CadastroPacienteDto) : string {
    let senha_gerada : string = data.nome.substring(0, 5);
    senha_gerada += data.data_nascimento.substring(0, 2);
    senha_gerada += '@*';

    return senha_gerada;
}

