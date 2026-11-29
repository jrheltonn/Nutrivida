import 'reflect-metadata';

import { describe, it, expect, vi } from 'vitest';
import {
    BadRequestException,
    NotFoundException,
} from '@nestjs/common';

import { ConsumoService } from '../src/consumo/consumo.service.js';
import {
    TipoRefeicao,
    type CreateConsumoDto,
} from '../src/consumo/dto/create-consumo.dto.js';

import type { SupabaseService } from '../src/supabase/supabase.service.js';

type RespostaBanco = {
    data?: unknown;
    error?: unknown;
    count?: number | null;
};

type RoteiroBanco = Record<string, RespostaBanco[]>;

function prepararService(roteiro: RoteiroBanco) {
    function criarQuery(resposta: RespostaBanco) {
        const resultado = {
            data: null,
            error: null,
            count: null,
            ...resposta,
        };

        const promessa = Promise.resolve(resultado);

        return {
            select: vi.fn().mockReturnThis(),
            insert: vi.fn().mockReturnThis(),
            upsert: vi.fn().mockReturnThis(),
            delete: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            order: vi.fn().mockReturnThis(),

            single: vi.fn().mockResolvedValue(resultado),
            maybeSingle: vi.fn().mockResolvedValue(resultado),

            then: promessa.then.bind(promessa),
        };
    }

    const consultas: {
        tabela: string;
        query: ReturnType<typeof criarQuery>;
    }[] = [];

    const from = vi.fn((tabela: string) => {
        const resposta = roteiro[tabela]?.shift();

        if (resposta === undefined) {
            throw new Error(
                `Falta uma resposta simulada para a tabela: ${tabela}`,
            );
        }

        const query = criarQuery(resposta);
        consultas.push({ tabela, query });

        return query;
    });

    const supabaseMock = {
        getClient: () => ({ from }),
    };

    const service = new ConsumoService(
        supabaseMock as unknown as SupabaseService,
    );

    function consultasDa(tabela: string) {
        return consultas
            .filter(consulta => consulta.tabela === tabela)
            .map(consulta => consulta.query);
    }

    return { service, from, consultasDa };
}

function criarDto(): CreateConsumoDto {
    return {
        data_consumo: '2026-11-30',
        tipo_refeicao: TipoRefeicao.ALMOCO,
        itens: [
            { id_alimento: 10, quantidade_g: 100 },
            { id_alimento: 20, quantidade_g: 75.5 },
        ],
    };
}

function roteiroNovoConsumo(): RoteiroBanco {
    return {
        consumo: [
            // Busca inicial: ainda não existe consumo.
            { data: null },

            // Inserção: o banco devolve o identificador.
            { data: { id_consumo: 7 } },
        ],
        item_consumido: [
            // Nenhum item registrado anteriormente.
            { data: [] },

            // Gravação dos itens sem erro.
            {},
        ],
    };
}

// Nos testes de criação, isolamos a busca final.
// findByDate será testado separadamente.
function prepararCriacao(
    roteiro: RoteiroBanco = roteiroNovoConsumo(),
) {
    const ambiente = prepararService(roteiro);

   const diario = [
    {
        id_consumo: 7,
        data_consumo: '2026-11-30',
        horario: '12:00:00',
        dia_semana: 'SEGUNDA',
        tipo_refeicao: TipoRefeicao.ALMOCO,
        item_consumido: [],
    },
];

    const buscaFinal = vi
        .spyOn(ambiente.service, 'findByDate')
        .mockResolvedValue(diario);

    return { ...ambiente, buscaFinal, diario };
}

function roteiroRemocao(): RoteiroBanco {
    return {
        consumo: [
            { data: { id_consumo: 7 } },
        ],
        item_consumido: [
            // Exclusão do item sem erro.
            {},

            // Ainda resta um item.
            { count: 1 },
        ],
    };
}

describe('ConsumoService — criação', () => {
    it('deve criar o consumo para o paciente, data e refeição informados', async () => {
        const {
            service,
            consultasDa,
            buscaFinal,
            diario,
        } = prepararCriacao();

        const dto = criarDto();

        const resultado = await service.create('paciente-1', dto);

        const consumos = consultasDa('consumo');
        const itens = consultasDa('item_consumido');

        expect(consumos[0].eq).toHaveBeenCalledWith(
            'uuid_paciente',
            'paciente-1',
        );
        expect(consumos[0].eq).toHaveBeenCalledWith(
            'data_consumo',
            '2026-11-30',
        );
        expect(consumos[0].eq).toHaveBeenCalledWith(
            'tipo_refeicao',
            TipoRefeicao.ALMOCO,
        );

        expect(consumos[1].insert).toHaveBeenCalledWith({
            uuid_paciente: 'paciente-1',
            data_consumo: '2026-11-30',
            horario: '12:00:00',
            dia_semana: 'SEGUNDA',
            tipo_refeicao: TipoRefeicao.ALMOCO,
        });

        expect(itens[1].upsert).toHaveBeenCalledWith(
            [
                {
                    id_consumo: 7,
                    id_alimento: 10,
                    quantidade_g: 100,
                },
                {
                    id_consumo: 7,
                    id_alimento: 20,
                    quantidade_g: 75.5,
                },
            ],
            { onConflict: 'id_consumo,id_alimento' },
        );

        expect(buscaFinal).toHaveBeenCalledWith(
            'paciente-1',
            '2026-11-30',
        );

        expect(resultado).toBe(diario);
    });

    it('deve reutilizar o consumo e somar quantidades do mesmo alimento', async () => {
        const { service, consultasDa } = prepararCriacao({
            consumo: [
                { data: { id_consumo: 7 } },
            ],
            item_consumido: [
                {
                    data: [
                        { id_alimento: 10, quantidade_g: '50' },
                        { id_alimento: 20, quantidade_g: 25 },
                    ],
                },
                {},
            ],
        });

        const dto = criarDto();
        dto.itens = [
            { id_alimento: 10, quantidade_g: 25 },
            { id_alimento: 10, quantidade_g: 5 },
            { id_alimento: 30, quantidade_g: 12.5 },
        ];

        await service.create('paciente-1', dto);

        const consumos = consultasDa('consumo');
        const itens = consultasDa('item_consumido');

        expect(consumos).toHaveLength(1);
        expect(consumos[0].insert).not.toHaveBeenCalled();

        expect(itens[1].upsert).toHaveBeenCalledWith(
            [
                {
                    id_consumo: 7,
                    id_alimento: 10,
                    quantidade_g: 80,
                },
                {
                    id_consumo: 7,
                    id_alimento: 20,
                    quantidade_g: 25,
                },
                {
                    id_consumo: 7,
                    id_alimento: 30,
                    quantidade_g: 12.5,
                },
            ],
            { onConflict: 'id_consumo,id_alimento' },
        );
    });

    it.each([
        [TipoRefeicao.CAFE_DA_MANHA, '08:00:00'],
        [TipoRefeicao.ALMOCO, '12:00:00'],
        [TipoRefeicao.LANCHE, '16:00:00'],
        [TipoRefeicao.JANTAR, '20:00:00'],
    ] as const)(
        'deve usar o horário padrão de %s quando não informado',
        async (tipo, horario) => {
            const { service, consultasDa } = prepararCriacao();

            const dto = criarDto();
            dto.tipo_refeicao = tipo;

            await service.create('paciente-1', dto);

            expect(
                consultasDa('consumo')[1].insert,
            ).toHaveBeenCalledWith(
                expect.objectContaining({
                    tipo_refeicao: tipo,
                    horario,
                }),
            );
        },
    );

    it('deve preservar o horário informado', async () => {
        const { service, consultasDa } = prepararCriacao();

        const dto = criarDto();
        dto.horario = '13:15:00';

        await service.create('paciente-1', dto);

        expect(
            consultasDa('consumo')[1].insert,
        ).toHaveBeenCalledWith(
            expect.objectContaining({
                horario: '13:15:00',
            }),
        );
    });

    it('deve recuperar o consumo existente após conflito de unicidade', async () => {
        const { service, consultasDa } = prepararCriacao({
            consumo: [
                { data: null },
                {
                    error: {
                        code: '23505',
                        message: 'Consumo duplicado',
                    },
                },
                { data: { id_consumo: 7 } },
            ],
            item_consumido: [
                { data: [] },
                {},
            ],
        });

        await service.create('paciente-1', criarDto());

        const consumos = consultasDa('consumo');

        expect(consumos).toHaveLength(3);

        expect(consumos[2].eq).toHaveBeenCalledWith(
            'uuid_paciente',
            'paciente-1',
        );
        expect(consumos[2].eq).toHaveBeenCalledWith(
            'data_consumo',
            '2026-11-30',
        );
        expect(consumos[2].eq).toHaveBeenCalledWith(
            'tipo_refeicao',
            TipoRefeicao.ALMOCO,
        );

        expect(
            consultasDa('item_consumido')[1].upsert,
        ).toHaveBeenCalledWith(
            expect.arrayContaining([
                expect.objectContaining({ id_consumo: 7 }),
            ]),
            { onConflict: 'id_consumo,id_alimento' },
        );
    });

    it('deve sinalizar erro se não conseguir recuperar o consumo após conflito', async () => {
        const {
            service,
            from,
            buscaFinal,
        } = prepararCriacao({
            consumo: [
                { data: null },
                {
                    error: {
                        code: '23505',
                        message: 'Consumo duplicado',
                    },
                },
                {
                    error: { message: 'Falha na recuperação' },
                },
            ],
        });

        await expect(
            service.create('paciente-1', criarDto()),
        ).rejects.toThrow('Erro ao criar consumo: Consumo duplicado');

        expect(from).not.toHaveBeenCalledWith('item_consumido');
        expect(buscaFinal).not.toHaveBeenCalled();
    });

    it.each([
        ['consumo', 0],
        ['consumo', 1],
        ['item_consumido', 0],
    ] as const)(
        'deve tratar erro da tabela %s na consulta de índice %i',
        async (tabela, indice) => {
            const roteiro = roteiroNovoConsumo();

            roteiro[tabela][indice] = {
                error: { message: 'Falha simulada' },
            };

            const { service, buscaFinal } =
                prepararCriacao(roteiro);

            await expect(
                service.create('paciente-1', criarDto()),
            ).rejects.toThrow(BadRequestException);

            expect(buscaFinal).not.toHaveBeenCalled();
        },
    );

    it('deve solicitar a exclusão do consumo novo se a gravação dos itens falhar', async () => {
        const roteiro = roteiroNovoConsumo();

        roteiro.item_consumido[1] = {
            error: { message: 'Falha ao salvar itens' },
        };

        // Resposta da tentativa de limpeza do consumo.
        roteiro.consumo.push({});

        const {
            service,
            consultasDa,
            buscaFinal,
        } = prepararCriacao(roteiro);

        await expect(
            service.create('paciente-1', criarDto()),
        ).rejects.toThrow('Erro ao salvar os itens consumidos');

        const consumos = consultasDa('consumo');

        expect(consumos).toHaveLength(3);
        expect(consumos[2].delete).toHaveBeenCalledOnce();

        expect(consumos[2].eq).toHaveBeenCalledWith(
            'id_consumo',
            7,
        );

        expect(buscaFinal).not.toHaveBeenCalled();
    });

    it('não deve excluir um consumo anterior quando a gravação dos itens falhar', async () => {
        const { service, consultasDa } = prepararCriacao({
            consumo: [
                { data: { id_consumo: 7 } },
            ],
            item_consumido: [
                { data: [] },
                {
                    error: { message: 'Falha ao salvar itens' },
                },
            ],
        });

        await expect(
            service.create('paciente-1', criarDto()),
        ).rejects.toThrow(BadRequestException);

        const consumos = consultasDa('consumo');

        expect(consumos).toHaveLength(1);
        expect(consumos[0].delete).not.toHaveBeenCalled();
    });
});

describe('ConsumoService — consulta', () => {
    it('deve solicitar filtro por paciente e data e ordenar por horário', async () => {
        const diario = [
            {
                id_consumo: 7,
                data_consumo: '2026-11-30',
                horario: '12:00:00',
                tipo_refeicao: TipoRefeicao.ALMOCO,
                item_consumido: [
                    { id_alimento: 10, quantidade_g: 100 },
                ],
            },
        ];

        const { service, consultasDa } = prepararService({
            consumo: [{ data: diario }],
        });

        const resultado = await service.findByDate(
            'paciente-1',
            '2026-11-30',
        );

        const consulta = consultasDa('consumo')[0];

        expect(consulta.eq).toHaveBeenCalledWith(
            'uuid_paciente',
            'paciente-1',
        );
        expect(consulta.eq).toHaveBeenCalledWith(
            'data_consumo',
            '2026-11-30',
        );
        expect(consulta.order).toHaveBeenCalledWith(
            'horario',
            { ascending: true },
        );

        expect(resultado).toEqual(diario);
    });

    it.each([[], null])(
        'deve devolver lista vazia quando o banco retornar %j',
        async data => {
            const { service } = prepararService({
                consumo: [{ data }],
            });

            await expect(
                service.findByDate('paciente-1', '2026-11-30'),
            ).resolves.toEqual([]);
        },
    );

    it('deve tratar erro da consulta do diário', async () => {
        const { service } = prepararService({
            consumo: [
                { error: { message: 'Falha na consulta' } },
            ],
        });

        await expect(
            service.findByDate('paciente-1', '2026-11-30'),
        ).rejects.toThrow(BadRequestException);
    });
});

describe('ConsumoService — remoção', () => {
    it('deve remover o item e manter o consumo quando ainda houver itens', async () => {
        const { service, consultasDa } = prepararService(
            roteiroRemocao(),
        );

        const resultado = await service.removeItem(
            'paciente-1',
            7,
            10,
        );

        const consumos = consultasDa('consumo');
        const itens = consultasDa('item_consumido');

        expect(consumos[0].eq).toHaveBeenCalledWith(
            'id_consumo',
            7,
        );
        expect(consumos[0].eq).toHaveBeenCalledWith(
            'uuid_paciente',
            'paciente-1',
        );

        expect(itens[0].delete).toHaveBeenCalledOnce();
        expect(itens[0].eq).toHaveBeenCalledWith('id_consumo', 7);
        expect(itens[0].eq).toHaveBeenCalledWith('id_alimento', 10);

        expect(itens[1].select).toHaveBeenCalledWith(
            'id_alimento',
            { count: 'exact', head: true },
        );
        expect(itens[1].eq).toHaveBeenCalledWith('id_consumo', 7);

        expect(consumos).toHaveLength(1);
        expect(consumos[0].delete).not.toHaveBeenCalled();

        expect(resultado).toEqual({
            message: 'Item removido com sucesso',
        });
    });

    it('deve solicitar a exclusão do consumo quando o último item for removido', async () => {
        const roteiro = roteiroRemocao();

        roteiro.item_consumido[1] = { count: 0 };
        roteiro.consumo.push({});

        const { service, consultasDa } =
            prepararService(roteiro);

        await service.removeItem('paciente-1', 7, 10);

        const consumos = consultasDa('consumo');

        expect(consumos).toHaveLength(2);
        expect(consumos[1].delete).toHaveBeenCalledOnce();
        expect(consumos[1].eq).toHaveBeenCalledWith(
            'id_consumo',
            7,
        );
    });

    it('não deve remover itens quando o consumo não for encontrado para o paciente', async () => {
        const { service, from } = prepararService({
            consumo: [{ data: null }],
        });

        await expect(
            service.removeItem('paciente-1', 7, 10),
        ).rejects.toThrow(NotFoundException);

        expect(from).not.toHaveBeenCalledWith('item_consumido');
    });

    it.each([
        ['consumo', 0],
        ['item_consumido', 0],
        ['item_consumido', 1],
        ['consumo', 1],
    ] as const)(
        'deve tratar erro da tabela %s na consulta de índice %i',
        async (tabela, indice) => {
            const roteiro = roteiroRemocao();

            // Prepara o caminho de exclusão do consumo vazio.
            roteiro.item_consumido[1] = { count: 0 };
            roteiro.consumo.push({});

            roteiro[tabela][indice] = {
                error: { message: 'Falha simulada' },
            };

            const { service } = prepararService(roteiro);

            await expect(
                service.removeItem('paciente-1', 7, 10),
            ).rejects.toThrow(BadRequestException);
        },
    );
});