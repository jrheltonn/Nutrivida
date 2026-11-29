import 'reflect-metadata';

import { describe, it, expect } from 'vitest';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

import {
    CreateConsumoDto,
    TipoRefeicao,
} from '../src/consumo/dto/create-consumo.dto.js';

import { CreateItemConsumidoDto } from '../src/consumo/dto/create-item-consumido.dto.js';
import { ListarConsumoQueryDto } from '../src/consumo/dto/listar-consumo-query.dto.js';

async function camposInvalidos(dto: object): Promise<string[]> {
    const erros = await validate(dto);
    return erros.map(erro => erro.property);
}

function dadosConsumo() {
    return {
        data_consumo: '2026-11-30',
        tipo_refeicao: TipoRefeicao.ALMOCO,
        itens: [
            { id_alimento: 10, quantidade_g: 100 },
        ],
    };
}

describe('CreateConsumoDto', () => {
    it.each(Object.values(TipoRefeicao))(
        'deve aceitar consumo válido do tipo %s',
        async tipo_refeicao => {
            const dto = plainToInstance(CreateConsumoDto, {
                ...dadosConsumo(),
                tipo_refeicao,
            });

            expect(await validate(dto)).toEqual([]);
        },
    );

    it.each(['data-invalida', '30/11/2026'])(
        'deve rejeitar data fora do formato aceito: %s',
        async data_consumo => {
            const dto = plainToInstance(CreateConsumoDto, {
                ...dadosConsumo(),
                data_consumo,
            });

            expect(await camposInvalidos(dto)).toContain(
                'data_consumo',
            );
        },
    );

    it('deve rejeitar tipo de refeição desconhecido', async () => {
        const dto = plainToInstance(CreateConsumoDto, {
            ...dadosConsumo(),
            tipo_refeicao: 'tipo_inexistente',
        });

        expect(await camposInvalidos(dto)).toContain(
            'tipo_refeicao',
        );
    });

    it('deve rejeitar consumo sem itens', async () => {
        const dto = plainToInstance(CreateConsumoDto, {
            ...dadosConsumo(),
            itens: [],
        });

        expect(await camposInvalidos(dto)).toContain('itens');
    });

    it('deve validar a quantidade dos itens internos', async () => {
        const dto = plainToInstance(CreateConsumoDto, {
            ...dadosConsumo(),
            itens: [
                { id_alimento: 10, quantidade_g: 0 },
            ],
        });

        expect(await camposInvalidos(dto)).toContain('itens');
    });

    it('deve rejeitar horário que não seja texto', async () => {
        const dto = plainToInstance(CreateConsumoDto, {
            ...dadosConsumo(),
            horario: 1230,
        });

        expect(await camposInvalidos(dto)).toContain('horario');
    });
});

describe('CreateItemConsumidoDto', () => {
    it.each([0.5, 100])(
        'deve aceitar quantidade positiva %s',
        async quantidade_g => {
            const dto = plainToInstance(CreateItemConsumidoDto, {
                id_alimento: 10,
                quantidade_g,
            });

            expect(await validate(dto)).toEqual([]);
        },
    );

    it.each([0, -10, '100'])(
        'deve rejeitar quantidade inválida: %s',
        async quantidade_g => {
            const dto = plainToInstance(CreateItemConsumidoDto, {
                id_alimento: 10,
                quantidade_g,
            });

            expect(await camposInvalidos(dto)).toContain(
                'quantidade_g',
            );
        },
    );

    it.each([0, -1, 1.5, '10'])(
        'deve rejeitar identificador de alimento inválido: %s',
        async id_alimento => {
            const dto = plainToInstance(CreateItemConsumidoDto, {
                id_alimento,
                quantidade_g: 100,
            });

            expect(await camposInvalidos(dto)).toContain(
                'id_alimento',
            );
        },
    );
});

describe('ListarConsumoQueryDto', () => {
    it('deve aceitar uma data válida para consulta', async () => {
        const dto = plainToInstance(ListarConsumoQueryDto, {
            data: '2026-11-30',
        });

        expect(await validate(dto)).toEqual([]);
    });

    it('deve rejeitar data inválida para consulta', async () => {
        const dto = plainToInstance(ListarConsumoQueryDto, {
            data: 'data-invalida',
        });

        expect(await camposInvalidos(dto)).toContain('data');
    });
});