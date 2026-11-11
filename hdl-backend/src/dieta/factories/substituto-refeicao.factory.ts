import { v4 as uuidv4 } from 'uuid';
import { CreateSubstitutoRefeicaoDto } from '../dto/create-substituto-refeicao.dto.js';
import { SubstitutoRefeicao } from '../entities/substituto-refeicao.entity.js';

export class SubstitutoRefeicaoFactory {
  static create(
    dto: CreateSubstitutoRefeicaoDto,
    unidadeRefeicaoId: string,
  ): SubstitutoRefeicao {
    const substituto = new SubstitutoRefeicao();

    substituto.id = uuidv4();
    substituto.unidadeRefeicaoId = unidadeRefeicaoId;
    substituto.alimentoId = dto.alimentoId;
    substituto.quantidade = dto.quantidade;

    return substituto;
  }
}
