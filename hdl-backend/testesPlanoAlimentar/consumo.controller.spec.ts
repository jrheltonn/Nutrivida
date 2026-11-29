import 'reflect-metadata';

import { describe, it, expect, vi } from 'vitest';
import {
    BadRequestException,
    NotFoundException,
} from '@nestjs/common';

import { ConsumoController } from '../src/consumo/consumo.controller.js';
import type { ConsumoService } from '../src/consumo/consumo.service.js';

import {
    TipoRefeicao,
    type CreateConsumoDto,
} from '../src/consumo/dto/create-consumo.dto.js';

import type { ListarConsumoQueryDto } from '../src/consumo/dto/listar-consumo-query.dto.js';

// Usa o próprio tipo de retorno do service.
type Diario = Awaited<
    ReturnType<ConsumoService['findByDate']>
>;

function criarDiario(): Diario {
    return [
        {
            id_consumo: 7,
            data_consumo: '2026-11-30',
            horario: '12:00:00',
            dia_semana: 'SEGUNDA',
            tipo_refeicao: TipoRefeicao.ALMOCO,
            item_consumido: [
                {
                    id_alimento: 10,
                    quantidade_g: 100,
                    alimento: [
                        {
                            id_alimento: 10,
                            descricao: 'Alimento de teste',
                            energia_kcal: 200,
                            proteina_g: 10,
                            carboidratos_g: 30,
                            lipidios_g: 4,
                        },
                    ],
                },
            ],
        },
    ];
}

function criarDto(): CreateConsumoDto {
    return {
        data_consumo: '2026-11-30',
        tipo_refeicao: TipoRefeicao.ALMOCO,
        itens: [
            { id_alimento: 10, quantidade_g: 100 },
        ],
    };
}

function requisicao(pacienteId: string) {
    return {
        user: {
            id: pacienteId,
            roles: ['paciente'],
        },
    };
}

function prepararController() {
    const diario = criarDiario();

    const service = {
        create: vi
            .fn<ConsumoService['create']>()
            .mockResolvedValue(diario),

        findByDate: vi
            .fn<ConsumoService['findByDate']>()
            .mockResolvedValue(diario),

        removeItem: vi
            .fn<ConsumoService['removeItem']>()
            .mockResolvedValue({
                message: 'Item removido com sucesso',
            }),
    };

    const controller = new ConsumoController(
        service as unknown as ConsumoService,
    );

    return { controller, service, diario };
}

describe('ConsumoController — criação', () => {
    it.each(['paciente-1', 'paciente-2'])(
        'deve encaminhar a criação usando o paciente da sessão: %s',
        async pacienteId => {
            const {
                controller,
                service,
                diario,
            } = prepararController();

            const dto = criarDto();

            const resultado = await controller.create(
                dto,
                requisicao(pacienteId),
            );

            expect(service.create).toHaveBeenCalledOnce();

            expect(service.create).toHaveBeenCalledWith(
                pacienteId,
                dto,
            );

            expect(resultado).toBe(diario);
        },
    );

    it('não deve usar o paciente informado no corpo como identificação da sessão', async () => {
        const { controller, service } = prepararController();

        const dto = Object.assign(criarDto(), {
            uuid_paciente: 'paciente-2',
        });

        await controller.create(
            dto,
            requisicao('paciente-1'),
        );

        expect(service.create).toHaveBeenCalledWith(
            'paciente-1',
            dto,
        );
    });

    it('deve propagar uma falha da criação', async () => {
        const { controller, service } = prepararController();

        const erro = new BadRequestException(
            'Falha ao registrar consumo',
        );

        service.create.mockRejectedValue(erro);

        await expect(
            controller.create(
                criarDto(),
                requisicao('paciente-1'),
            ),
        ).rejects.toBe(erro);
    });
});

describe('ConsumoController — consulta', () => {
    it.each(['paciente-1', 'paciente-2'])(
        'deve consultar pela data e pelo paciente da sessão: %s',
        async pacienteId => {
            const {
                controller,
                service,
                diario,
            } = prepararController();

            const query: ListarConsumoQueryDto = {
                data: '2026-11-30',
            };

            const resultado = await controller.findByDate(
                query,
                requisicao(pacienteId),
            );

            expect(service.findByDate).toHaveBeenCalledOnce();

            expect(service.findByDate).toHaveBeenCalledWith(
                pacienteId,
                '2026-11-30',
            );

            expect(resultado).toBe(diario);
        },
    );

    it('não deve substituir o paciente da sessão por um parâmetro da consulta', async () => {
        const { controller, service } = prepararController();

        const query = {
            data: '2026-11-30',
            uuid_paciente: 'paciente-2',
        };

        await controller.findByDate(
            query,
            requisicao('paciente-1'),
        );

        expect(service.findByDate).toHaveBeenCalledWith(
            'paciente-1',
            '2026-11-30',
        );
    });

    it('deve devolver lista vazia quando não houver consumos', async () => {
        const { controller, service } = prepararController();

        service.findByDate.mockResolvedValue([]);

        await expect(
            controller.findByDate(
                { data: '2026-11-30' },
                requisicao('paciente-1'),
            ),
        ).resolves.toEqual([]);
    });

    it('deve propagar uma falha da consulta', async () => {
        const { controller, service } = prepararController();

        const erro = new BadRequestException(
            'Falha ao consultar diário',
        );

        service.findByDate.mockRejectedValue(erro);

        await expect(
            controller.findByDate(
                { data: '2026-11-30' },
                requisicao('paciente-1'),
            ),
        ).rejects.toBe(erro);
    });
});

describe('ConsumoController — remoção', () => {
    it.each(['paciente-1', 'paciente-2'])(
        'deve encaminhar os identificadores e o paciente da sessão: %s',
        async pacienteId => {
            const { controller, service } = prepararController();

            const resultado = await controller.removeItem(
                7,
                10,
                requisicao(pacienteId),
            );

            expect(service.removeItem).toHaveBeenCalledOnce();

            expect(service.removeItem).toHaveBeenCalledWith(
                pacienteId,
                7,
                10,
            );

            expect(resultado).toEqual({
                message: 'Item removido com sucesso',
            });
        },
    );

    it.each([
        [
            'consumo não encontrado',
            new NotFoundException('Consumo não encontrado'),
        ],
        [
            'falha na remoção',
            new BadRequestException('Erro ao remover item'),
        ],
    ] as const)(
        'deve propagar o erro de %s',
        async (_, erro) => {
            const { controller, service } = prepararController();

            service.removeItem.mockRejectedValue(erro);

            await expect(
                controller.removeItem(
                    7,
                    10,
                    requisicao('paciente-1'),
                ),
            ).rejects.toBe(erro);
        },
    );
});