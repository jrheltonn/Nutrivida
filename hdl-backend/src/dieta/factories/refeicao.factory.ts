import { CreateRefeicaoDto } from "../dto/create-refeicao.dto.js";
import { Refeicao } from "../entities/refeicao.entity.js";
import { v4 as uuidv4 } from 'uuid';
import { UnidadeRefeicaoFactory } from "./unidaderefeicao.factory.js";

export class RefeicaoFactory {
        static create(dto: CreateRefeicaoDto, diaDietaId: string) : Refeicao {
                let refeicao = new Refeicao();

                refeicao.id = uuidv4();
                refeicao.diaDietaId = diaDietaId;
                refeicao.tipo = dto.tipo;
                refeicao.itens = dto.itens.map(unidade => UnidadeRefeicaoFactory.create(unidade, refeicao.id));
                return refeicao;
        }
}