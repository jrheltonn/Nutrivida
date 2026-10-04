import { CreateDietaDto } from "../dto/create-dieta.dto.js";
import { Dieta } from "../entities/dieta.entity.js";
import { v4 as uuidv4 } from 'uuid';
import { DiaDietaFactory } from "./diadieta.factory.js";

export class DietFactory {
        static create(dto: CreateDietaDto, pacienteId: string): Dieta {
                const dieta = new Dieta();

                dieta.id = uuidv4();
                dieta.nome = dto.nome;
                dieta.pacienteId = pacienteId;
                dieta.dias = dto.dias.map(dia => DiaDietaFactory.create(dia, dieta.id));

                return dieta;
        }
}