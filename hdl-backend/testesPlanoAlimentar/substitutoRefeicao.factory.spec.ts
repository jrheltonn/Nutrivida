import { describe, it, expect } from 'vitest';
import { validate as isUuid } from 'uuid';

import { SubstitutoRefeicaoFactory } from '../src/dieta/factories/substituto-refeicao.factory.js';
import type { CreateSubstitutoRefeicaoDto } from '../src/dieta/dto/create-substituto-refeicao.dto.js';

describe('SubstitutoRefeicaoFactory', () => {
    it('deve criar um substituto vinculado à unidade informada', () => {
        // Preparar
        const dto: CreateSubstitutoRefeicaoDto = {
            alimentoId: 20,
            quantidade: 100,
        };

        const unidadeRefeicaoId = 'unidade-123';

        // Executar
        const resultado = SubstitutoRefeicaoFactory.create(
            dto,
            unidadeRefeicaoId,
        );

        // Conferir
        expect(isUuid(resultado.id)).toBe(true);
        expect(resultado.unidadeRefeicaoId).toBe(unidadeRefeicaoId);
        expect(resultado.alimentoId).toBe(dto.alimentoId);
        expect(resultado.quantidade).toBe(dto.quantidade);
    });

    it('deve preservar uma quantidade fracionária', () => {
        const dto: CreateSubstitutoRefeicaoDto = {
            alimentoId: 20,
            quantidade: 75.5,
        };

        const resultado = SubstitutoRefeicaoFactory.create(
            dto,
            'unidade-123',
        );

        expect(resultado.quantidade).toBe(75.5);
    });

    it('deve gerar objetos e identificadores diferentes a cada criação', () => {
        const dto: CreateSubstitutoRefeicaoDto = {
            alimentoId: 20,
            quantidade: 100,
        };

        const primeiro = SubstitutoRefeicaoFactory.create(
            dto,
            'unidade-123',
        );

        const segundo = SubstitutoRefeicaoFactory.create(
            dto,
            'unidade-123',
        );

        expect(primeiro).not.toBe(segundo);
        expect(isUuid(primeiro.id)).toBe(true);
        expect(isUuid(segundo.id)).toBe(true);
        expect(primeiro.id).not.toBe(segundo.id);
    });

    it('não deve alterar nem compartilhar os dados de entrada', () => {
        const dto: CreateSubstitutoRefeicaoDto = {
            alimentoId: 20,
            quantidade: 100,
        };

        const original = structuredClone(dto);

        const resultado = SubstitutoRefeicaoFactory.create(
            dto,
            'unidade-123',
        );

        expect(dto).toEqual(original);

        resultado.alimentoId = 30;
        resultado.quantidade = 200;

        expect(dto).toEqual(original);
    });
});