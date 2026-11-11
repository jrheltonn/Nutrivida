import { CreateUnidadeRefeicaoDto } from '../dto/create-unidaderefeicao.dto.js';
import { UnidadeRefeicao } from '../entities/unidaderefeicao.entity.js';
import { v4 as uuidv4 } from 'uuid';
import { SubstitutoRefeicaoFactory } from './substituto-refeicao.factory.js';

export class UnidadeRefeicaoFactory {
  static create(
    dto: CreateUnidadeRefeicaoDto,
    refeicaoId: string,
  ): UnidadeRefeicao {
    let unidadeRefeicao = new UnidadeRefeicao();

    unidadeRefeicao.id = uuidv4();
    unidadeRefeicao.refeicaoId = refeicaoId;
    unidadeRefeicao.alimentoId = dto.alimento_id;
    unidadeRefeicao.quantidade = dto.quantidade;
    unidadeRefeicao.unidade = dto.unidade;
    unidadeRefeicao.substitutos = (dto.substitutos ?? []).map((substituto) =>
      SubstitutoRefeicaoFactory.create(substituto, unidadeRefeicao.id),
    );
    return unidadeRefeicao;
  }
}
