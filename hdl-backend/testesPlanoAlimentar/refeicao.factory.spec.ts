import { describe, it, expect } from 'vitest';
import { validate as isUuid } from 'uuid';

import { RefeicaoFactory } from '../src/dieta/factories/refeicao.factory.js';
import { TIPO_REFEICAO } from '../src/dieta/entities/tipo_refeicao.entity.js';
import type { CreateRefeicaoDto } from '../src/dieta/dto/create-refeicao.dto.js';

// Cada chamada fornece uma entrada nova para o teste.
function criarDto(): CreateRefeicaoDto {
    return {
        tipo: TIPO_REFEICAO.ALMOCO,
        horario: '12:30',
        itens: [
            {
                alimento_id: 10,
                quantidade: 150,
                unidade: 'g',
                substitutos: [
                    { alimentoId: 20, quantidade: 100 },
                ],
            },
            {
                alimento_id: 30,
                quantidade: 80,
                unidade: 'g',
                substitutos: [
                    { alimentoId: 40, quantidade: 60 },
                    { alimentoId: 50, quantidade: 75 },
                ],
            },
        ],
    };
}

describe('RefeicaoFactory', () => {
    it('deve criar a refeição com tipo, horário e dia informados', () => {
        const dto = criarDto();
        const diaDietaId = 'dia-123';

        const resultado = RefeicaoFactory.create(dto, diaDietaId);

        expect(isUuid(resultado.id)).toBe(true);
        expect(resultado.diaDietaId).toBe(diaDietaId);
        expect(resultado.tipo).toBe(dto.tipo);
        expect(resultado.horario).toBe(dto.horario);
    });

    it('deve criar todos os itens e substitutos com os vínculos corretos', () => {
        const dto = criarDto();

        const resultado = RefeicaoFactory.create(dto, 'dia-123');

        expect(resultado.itens).toHaveLength(dto.itens.length);

        resultado.itens.forEach((item, indiceItem) => {
            const entradaItem = dto.itens[indiceItem];

            expect(isUuid(item.id)).toBe(true);
            expect(item.refeicaoId).toBe(resultado.id);
            expect(item.alimentoId).toBe(entradaItem.alimento_id);
            expect(item.quantidade).toBe(entradaItem.quantidade);
            expect(item.unidade).toBe(entradaItem.unidade);

            const entradasSubstitutos = entradaItem.substitutos ?? [];

            expect(item.substitutos).toHaveLength(
                entradasSubstitutos.length,
            );

            item.substitutos.forEach((substituto, indiceSubstituto) => {
                const entradaSubstituto =
                    entradasSubstitutos[indiceSubstituto];

                expect(isUuid(substituto.id)).toBe(true);
                expect(substituto.unidadeRefeicaoId).toBe(item.id);
                expect(substituto.alimentoId).toBe(
                    entradaSubstituto.alimentoId,
                );
                expect(substituto.quantidade).toBe(
                    entradaSubstituto.quantidade,
                );
            });
        });
    });

    it('deve permitir a criação sem horário, pois ele é opcional', () => {
        const dto = criarDto();
        delete dto.horario;

        const resultado = RefeicaoFactory.create(dto, 'dia-123');

        expect(resultado.horario).toBeUndefined();
        expect(resultado.itens).toHaveLength(2);
    });

    it('não deve alterar nem compartilhar os dados de entrada', () => {
        const dto = criarDto();
        const original = structuredClone(dto);

        const resultado = RefeicaoFactory.create(dto, 'dia-123');

        expect(dto).toEqual(original);

        resultado.horario = '13:00';
        resultado.itens[0].quantidade = 999;
        resultado.itens[0].substitutos[0].quantidade = 888;

        expect(dto).toEqual(original);
    });
});