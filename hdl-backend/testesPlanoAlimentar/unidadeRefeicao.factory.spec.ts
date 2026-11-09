
import { describe, it, expect } from 'vitest';
import { validate as isUuid } from 'uuid';

import { UnidadeRefeicaoFactory } from '../src/dieta/factories/unidaderefeicao.factory.js';
import type { CreateUnidadeRefeicaoDto } from '../src/dieta/dto/create-unidaderefeicao.dto.js';

describe('UnidadeRefeicaoFactory', () => {
    it('deve criar uma unidade de refeição com os dados informados', () => {
        const dto: CreateUnidadeRefeicaoDto = {
            alimentoId: 10,
            quantidade: 150,
            unidade: 'g',
        };

        const refeicaoId = 'refeicao-123';

        const resultado = UnidadeRefeicaoFactory.create(dto, refeicaoId);

        expect(resultado.alimentoId).toBe(dto.alimentoId);
        expect(resultado.quantidade).toBe(dto.quantidade);
        expect(resultado.unidade).toBe(dto.unidade);
        expect(resultado.refeicaoId).toBe(refeicaoId);
        expect(isUuid(resultado.id)).toBe(true);
    });
});