import { describe, it, expect } from 'vitest';
import { validate as isUuid } from 'uuid';

import { UnidadeRefeicaoFactory } from '../src/dieta/factories/unidaderefeicao.factory.js';
import { UnidadeRefeicao } from '../src/dieta/entities/unidaderefeicao.entity.js';
import type { CreateUnidadeRefeicaoDto } from '../src/dieta/dto/create-unidaderefeicao.dto.js';

// Devolve uma entrada nova para cada teste.
function criarDto(): CreateUnidadeRefeicaoDto {
    return {
        alimento_id: 10,
        quantidade: 150,
        unidade: 'g',
    };
}

describe('UnidadeRefeicaoFactory', () => {
    it('deve criar a unidade com os dados informados', () => {
        const dto = criarDto();
        const refeicaoId = 'refeicao-123';

        const resultado = UnidadeRefeicaoFactory.create(dto, refeicaoId);

        expect(resultado).toBeInstanceOf(UnidadeRefeicao);
        expect(isUuid(resultado.id)).toBe(true);

        expect(resultado.refeicaoId).toBe(refeicaoId);
        expect(resultado.alimentoId).toBe(dto.alimento_id);
        expect(resultado.quantidade).toBe(dto.quantidade);
        expect(resultado.unidade).toBe(dto.unidade);
    });

    it('deve criar uma lista vazia quando substitutos não forem informados', () => {
        const dto = criarDto();

        const resultado = UnidadeRefeicaoFactory.create(
            dto,
            'refeicao-123',
        );

        expect(resultado.substitutos).toEqual([]);
    });

    it('deve aceitar uma lista explícita de substitutos vazia', () => {
        const dto = criarDto();
        dto.substitutos = [];

        const resultado = UnidadeRefeicaoFactory.create(
            dto,
            'refeicao-123',
        );

        expect(resultado.substitutos).toEqual([]);
    });

    it('deve criar todos os substitutos vinculados à unidade', () => {
        const dto = criarDto();

        dto.substitutos = [
            { alimentoId: 20, quantidade: 100 },
            { alimentoId: 30, quantidade: 80 },
        ];

        const resultado = UnidadeRefeicaoFactory.create(
            dto,
            'refeicao-123',
        );

        expect(resultado.substitutos).toHaveLength(2);

        resultado.substitutos.forEach((substituto, indice) => {
            const entrada = dto.substitutos![indice];

            expect(isUuid(substituto.id)).toBe(true);
            expect(substituto.unidadeRefeicaoId).toBe(resultado.id);
            expect(substituto.alimentoId).toBe(entrada.alimentoId);
            expect(substituto.quantidade).toBe(entrada.quantidade);
        });

        const ids = [
            resultado.id,
            ...resultado.substitutos.map(substituto => substituto.id),
        ];

        expect(new Set(ids).size).toBe(3);
    });

    it('deve preservar quantidades fracionárias', () => {
        const dto = criarDto();
        dto.quantidade = 12.5;
        dto.substitutos = [
            { alimentoId: 20, quantidade: 7.25 },
        ];

        const resultado = UnidadeRefeicaoFactory.create(
            dto,
            'refeicao-123',
        );

        expect(resultado.quantidade).toBe(12.5);
        expect(resultado.substitutos[0].quantidade).toBe(7.25);
    });

    it('não deve alterar nem compartilhar os dados de entrada', () => {
        const dto = criarDto();
        dto.substitutos = [
            { alimentoId: 20, quantidade: 100 },
        ];

        const original = structuredClone(dto);

        const resultado = UnidadeRefeicaoFactory.create(
            dto,
            'refeicao-123',
        );

        expect(dto).toEqual(original);

        resultado.quantidade = 999;
        resultado.substitutos[0].quantidade = 888;

        expect(dto).toEqual(original);
    });
});