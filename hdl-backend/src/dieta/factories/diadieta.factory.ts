import { CreateDiaDietaDto } from "../dto/create-diadieta.dto.js";
import { DiaDieta } from "../entities/diadieta.entity.js";
import { v4 as uuidv4 } from 'uuid';
import { RefeicaoFactory } from "./refeicao.factory.js";


export class DiaDietaFactory {
        static create(dto: CreateDiaDietaDto, dietaId: string) : DiaDieta {
                let diaDieta = new DiaDieta();

                diaDieta.id = uuidv4();
                diaDieta.diaDaSemana = dto.diaDaSemana;
                diaDieta.dietaId = dietaId;
                diaDieta.refeicoes = dto.refeicoes.map(refeicao => RefeicaoFactory.create(refeicao, diaDieta.id))

                return diaDieta;
        }
}