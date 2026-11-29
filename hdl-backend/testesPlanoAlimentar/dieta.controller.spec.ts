import 'reflect-metadata';

import { describe, it, expect, vi } from 'vitest';
import {
    ForbiddenException,
    NotFoundException,
} from '@nestjs/common';

import { DietaController } from '../src/dieta/dieta.controller.js';
import type { DietaService } from '../src/dieta/dieta.service.js';
import type { Dieta } from '../src/dieta/entities/dieta.entity.js';
import type { CreateDietaDto } from '../src/dieta/dto/create-dieta.dto.js';

import { VinculoService } from '../src/auth/vinculo.service.js';
import type { CRUDUsuario } from '../src/usuarios/crud-usuarios.service.js';

import { TIPO_REFEICAO } from '../src/dieta/entities/tipo_refeicao.entity.js';

function criarDto(): CreateDietaDto {
    return {
        nome: 'Plano semanal',
        descricao: 'Descrição do plano',
        dias: [
            {
                dia_da_semana: 1,
                refeicoes: [
                    {
                        tipo: TIPO_REFEICAO.ALMOCO,
                        horario: '12:30',
                        itens: [
                            {
                                alimento_id: 10,
                                quantidade: 150,
                                unidade: 'g',
                            },
                        ],
                    },
                ],
            },
        ],
    };
}

// Representa o usuário que a autenticação colocaria na requisição.
function requisicao(
    id: string,
    papel: 'nutricionista' | 'paciente',
) {
    return {
        user: {
            id,
            name: 'Usuário de teste',
            email: 'teste@example.com',
            roles: [papel],
        },
    };
}

function prepararController() {
    // Resposta mínima do service para os testes de encaminhamento.
    // A composição dos dias e itens é testada em outros arquivos.
    const dieta: Dieta = {
        id: 'dieta-1',
        uuid_paciente: 'paciente-1',
        uuid_nutricionista: 'nutri-1',
        nome: 'Plano semanal',
        descricao: 'Descrição do plano',
        dias: [],
    };

    const service = {
        create: vi
            .fn<DietaService['create']>()
            .mockResolvedValue(dieta),

        findById: vi
            .fn<DietaService['findById']>()
            .mockResolvedValue(dieta),

        findAll: vi
            .fn<DietaService['findAll']>()
            .mockResolvedValue([dieta]),

        updateMetadados: vi
            .fn<DietaService['updateMetadados']>()
            .mockResolvedValue(dieta),

        replace: vi
            .fn<DietaService['replace']>()
            .mockResolvedValue(dieta),

        remove: vi
            .fn<DietaService['remove']>()
            .mockResolvedValue(undefined),
    };

    // Por padrão, o paciente pertence ao nutricionista "nutri-1".
    const buscarPaciente = vi.fn().mockResolvedValue([
        {
            uuid: 'paciente-1',
            uuid_nutricionista: 'nutri-1',
        },
    ]);

    const crudMock = {
        readPaciente: buscarPaciente,
    };

    const vinculoService = new VinculoService(
        crudMock as unknown as CRUDUsuario,
    );

    const controller = new DietaController(
    service as unknown as DietaService,
    vinculoService,
);

    // Relaciona o nome da operação no controller ao método do service.
    const gravacoes = {
        create: service.create,
        update: service.updateMetadados,
        replace: service.replace,
        remove: service.remove,
    };

    return {
        controller,
        service,
        buscarPaciente,
        gravacoes,
        dieta,
    };
}

type OperacaoEscrita = 'create' | 'update' | 'replace' | 'remove';

// Permite repetir os mesmos cenários de autorização para cada operação.
function executarEscrita(
    controller: DietaController,
    operacao: OperacaoEscrita,
    req: ReturnType<typeof requisicao>,
) {
    switch (operacao) {
        case 'create':
            return controller.create(
                'paciente-1',
                criarDto(),
                req,
            );

        case 'update':
            return controller.update(
                'dieta-1',
                {
                    nome: 'Novo nome',
                    descricao: 'Nova descrição',
                },
                req,
            );

        case 'replace':
            return controller.replace(
                'dieta-1',
                criarDto(),
                req,
            );

        case 'remove':
            return controller.remove('dieta-1', req);
    }
}

describe('DietaController — criação e leitura', () => {
    it('deve criar a dieta para o paciente e nutricionista corretos', async () => {
        const {
            controller,
            service,
            buscarPaciente,
            dieta,
        } = prepararController();

        const dto = criarDto();
        const req = requisicao('nutri-1', 'nutricionista');

        const resultado = await controller.create(
            'paciente-1',
            dto,
            req,
        );

        expect(buscarPaciente).toHaveBeenCalledWith('paciente-1');

        expect(service.create).toHaveBeenCalledWith(
            dto,
            'paciente-1',
            'nutri-1',
        );

        expect(resultado).toBe(dieta);
    });

    it.each([
        ['paciente-1', 'paciente'],
        ['nutri-1', 'nutricionista'],
    ] as const)(
        'deve permitir que %s consulte a dieta',
        async (id, papel) => {
            const { controller, service, dieta } =
                prepararController();

            const resultado = await controller.findById(
                'dieta-1',
                requisicao(id, papel),
            );

            expect(service.findById).toHaveBeenCalledWith('dieta-1');
            expect(resultado).toBe(dieta);
        },
    );

    it.each([
        ['paciente-2', 'paciente'],
        ['nutri-2', 'nutricionista'],
    ] as const)(
        'deve impedir que %s consulte a dieta de outro paciente',
        async (id, papel) => {
            const { controller } = prepararController();

            await expect(
                controller.findById(
                    'dieta-1',
                    requisicao(id, papel),
                ),
            ).rejects.toThrow(ForbiddenException);
        },
    );

    it('deve lançar NotFoundException para dieta inexistente', async () => {
        const { controller, service } = prepararController();
        service.findById.mockResolvedValue(null);

        await expect(
            controller.findById(
                'inexistente',
                requisicao('paciente-1', 'paciente'),
            ),
        ).rejects.toThrow(NotFoundException);
    });

    it('deve propagar erro da busca de dieta', async () => {
        const { controller, service } = prepararController();
        const erro = new Error('Falha ao buscar dieta');

        service.findById.mockRejectedValue(erro);

        await expect(
            controller.findById(
                'dieta-1',
                requisicao('paciente-1', 'paciente'),
            ),
        ).rejects.toBe(erro);
    });

    it.each([
        ['paciente-1', 'paciente'],
        ['nutri-1', 'nutricionista'],
    ] as const)(
        'deve permitir que %s liste as dietas do paciente',
        async (id, papel) => {
            const { controller, service, dieta } =
                prepararController();

            const resultado = await controller.findAll(
                'paciente-1',
                requisicao(id, papel),
            );

            expect(service.findAll).toHaveBeenCalledWith('paciente-1');
            expect(resultado).toEqual([dieta]);
        },
    );

    it.each([
        ['paciente-2', 'paciente'],
        ['nutri-2', 'nutricionista'],
    ] as const)(
        'deve bloquear a listagem para %s antes de chamar o service',
        async (id, papel) => {
            const { controller, service } = prepararController();

            await expect(
                controller.findAll(
                    'paciente-1',
                    requisicao(id, papel),
                ),
            ).rejects.toThrow(ForbiddenException);

            expect(service.findAll).not.toHaveBeenCalled();
        },
    );

    it('deve devolver lista vazia quando não houver dietas', async () => {
        const { controller, service } = prepararController();
        service.findAll.mockResolvedValue([]);

        await expect(
            controller.findAll(
                'paciente-1',
                requisicao('paciente-1', 'paciente'),
            ),
        ).resolves.toEqual([]);
    });
});

describe('DietaController — alteração e exclusão', () => {
    it('deve encaminhar nome e descrição para atualização', async () => {
        const { controller, service, dieta } = prepararController();

        const resultado = await controller.update(
            'dieta-1',
            {
                nome: 'Novo nome',
                descricao: 'Nova descrição',
            },
            requisicao('nutri-1', 'nutricionista'),
        );

        expect(service.findById).toHaveBeenCalledWith('dieta-1');

        expect(service.updateMetadados).toHaveBeenCalledWith(
            'dieta-1',
            {
                nome: 'Novo nome',
                descricao: 'Nova descrição',
            },
        );

        expect(resultado).toBe(dieta);
    });

    it('deve encaminhar a substituição completa', async () => {
        const { controller, service, dieta } = prepararController();
        const dto = criarDto();

        const resultado = await controller.replace(
            'dieta-1',
            dto,
            requisicao('nutri-1', 'nutricionista'),
        );

        expect(service.replace).toHaveBeenCalledWith(
            'dieta-1',
            dto,
        );

        expect(resultado).toBe(dieta);
    });

    it('deve encaminhar a exclusão e retornar sem valor', async () => {
        const { controller, service } = prepararController();

        await expect(
            controller.remove(
                'dieta-1',
                requisicao('nutri-1', 'nutricionista'),
            ),
        ).resolves.toBeUndefined();

        expect(service.remove).toHaveBeenCalledWith('dieta-1');
    });

    it.each(['update', 'replace', 'remove'] as const)(
        'deve impedir %s de dieta inexistente',
        async operacao => {
            const {
                controller,
                service,
                gravacoes,
            } = prepararController();

            service.findById.mockResolvedValue(null);

            await expect(
                executarEscrita(
                    controller,
                    operacao,
                    requisicao('nutri-1', 'nutricionista'),
                ),
            ).rejects.toThrow(NotFoundException);

            expect(gravacoes[operacao]).not.toHaveBeenCalled();
        },
    );

    it('deve lançar NotFoundException se a atualização retornar null', async () => {
        const { controller, service } = prepararController();

        service.updateMetadados.mockResolvedValue(null);

        await expect(
            executarEscrita(
                controller,
                'update',
                requisicao('nutri-1', 'nutricionista'),
            ),
        ).rejects.toThrow(NotFoundException);
    });

    it('deve lançar NotFoundException se a substituição retornar null', async () => {
        const { controller, service } = prepararController();

        service.replace.mockResolvedValue(null);

        await expect(
            executarEscrita(
                controller,
                'replace',
                requisicao('nutri-1', 'nutricionista'),
            ),
        ).rejects.toThrow(NotFoundException);
    });
});

describe('DietaController — bloqueio de gravações', () => {
    describe.each([
        ['nutri-2', 'nutricionista'],
        ['paciente-1', 'paciente'],
    ] as const)(
        'usuário %s',
        (id, papel) => {
            it.each([
                'create',
                'update',
                'replace',
                'remove',
            ] as const)(
                'não deve permitir a operação %s',
                async operacao => {
                    const {
                        controller,
                        gravacoes,
                    } = prepararController();

                    await expect(
                        executarEscrita(
                            controller,
                            operacao,
                            requisicao(id, papel),
                        ),
                    ).rejects.toThrow(ForbiddenException);

                    expect(
                        gravacoes[operacao],
                    ).not.toHaveBeenCalled();
                },
            );
        },
    );

    it('não deve criar a dieta se a consulta do vínculo falhar', async () => {
        const {
            controller,
            buscarPaciente,
            service,
        } = prepararController();

        const erro = new Error('Falha ao consultar vínculo');
        buscarPaciente.mockRejectedValue(erro);

        await expect(
            controller.create(
                'paciente-1',
                criarDto(),
                requisicao('nutri-1', 'nutricionista'),
            ),
        ).rejects.toBe(erro);

        expect(service.create).not.toHaveBeenCalled();
    });
});

describe('DietaController — erros dos serviços de gravação', () => {
    it.each([
        'create',
        'update',
        'replace',
        'remove',
    ] as const)(
        'deve propagar erro da operação %s',
        async operacao => {
            const {
                controller,
                gravacoes,
            } = prepararController();

            const erro = new Error(`Falha em ${operacao}`);

            gravacoes[operacao].mockRejectedValue(erro);

            await expect(
                executarEscrita(
                    controller,
                    operacao,
                    requisicao('nutri-1', 'nutricionista'),
                ),
            ).rejects.toBe(erro);
        },
    );
});