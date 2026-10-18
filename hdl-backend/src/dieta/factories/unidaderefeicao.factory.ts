import { CreateUnidadeRefeicaoDto } from "../dto/create-unidaderefeicao.dto.js";
import { UnidadeRefeicao } from "../entities/unidaderefeicao.entity.js";
import { v4 as uuidv4 } from 'uuid';

export class UnidadeRefeicaoFactory {
        static create(dto: CreateUnidadeRefeicaoDto, refeicaoId: string) : UnidadeRefeicao {
                let unidadeRefeicao = new UnidadeRefeicao();

                unidadeRefeicao.id = uuidv4();
                unidadeRefeicao.refeicaoId = refeicaoId;
                unidadeRefeicao.alimentoId = dto.alimentoId;
                unidadeRefeicao.quantidade = dto.quantidade;
                unidadeRefeicao.unidade = dto.unidade;

                return unidadeRefeicao;
        }
}