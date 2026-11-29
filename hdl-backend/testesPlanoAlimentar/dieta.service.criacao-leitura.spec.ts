import 'reflect-metadata';

import { describe, it, expect, vi } from 'vitest';

import { DietaService } from '../src/dieta/dieta.service.js';
import type { SupabaseService } from '../src/supabase/supabase.service.js';
import type { CreateDietaDto } from '../src/dieta/dto/create-dieta.dto.js';
import { TIPO_REFEICAO } from '../src/dieta/entities/tipo_refeicao.entity.js';

// Formato das respostas simuladas do Supabase.
type RespostaBanco = {
    data?: unknown;
    error?: unknown;
};

// Cada tabela recebe uma fila de respostas.
type RoteiroBanco = Record<string, RespostaBanco[]>;

function prepararService(roteiro: RoteiroBanco) {
    const consultas: {
        tabela: string;
        query: ReturnType<typeof criarQuery>;
    }[] = [];

    function criarQuery(resposta: RespostaBanco) {
        const resultado = {
            data: null,
            error: null,
            ...resposta,
        };

        const promessa = Promise.resolve(resultado);

        return {
            insert: vi.fn().mockReturnThis(),
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            order: vi.fn().mockReturnThis(),

            single: vi.fn().mockResolvedValue(resultado),
            maybeSingle: vi.fn().mockResolvedValue(resultado),

            // Permite await direto na query, como ocorre no insert de itens.
            then: promessa.then.bind(promessa),
        };
    }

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

    const service = new DietaService(
        supabaseMock as unknown as SupabaseService,
    );

    function insercoes(tabela: string) {
        return consultas
            .filter(consulta => consulta.tabela === tabela)
            .flatMap(consulta =>
                consulta.query.insert.mock.calls.map(
                    chamada => chamada[0],
                ),
            );
    }

    return { service, from, consultas, insercoes };
}
function criarDto(): CreateDietaDto {
    return {
        nome: 'Plano semanal',
        descricao: 'Plano de teste',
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
                            {
                                alimento_id: 20,
                                quantidade: 80,
                                unidade: 'g',
                            },
                        ],
                    },
                    {
                        tipo: TIPO_REFEICAO.JANTAR,
                        horario: '19:00',
                        itens: [
                            {
                                alimento_id: 30,
                                quantidade: 120,
                                unidade: 'g',
                            },
                        ],
                    },
                ],
            },
            {
                dia_da_semana: 2,
                refeicoes: [
                    {
                        tipo: TIPO_REFEICAO.CAFE_DA_MANHA,
                        itens: [
                            {
                                alimento_id: 40,
                                quantidade: 75.5,
                                unidade: 'g',
                            },
                        ],
                    },
                ],
            },
        ],
    };
}

// Representa a resposta de uma busca no banco.
// Esta função apenas monta dados de exemplo; não acessa o banco.
function registroDoBanco() {
    const dto = criarDto();

    return {
        id: 'dieta-1',
        uuid_paciente: 'paciente-1',
        uuid_nutricionista: 'nutri-1',
        nome: dto.nome,
        descricao: dto.descricao,

        dias: dto.dias.map((dia, indiceDia) => {
            const diaId = `dia-${indiceDia + 1}`;

            return {
                id: diaId,
                dieta_id: 'dieta-1',
                dia_da_semana: dia.dia_da_semana,

                refeicoes: dia.refeicoes.map((refeicao, indiceRefeicao) => {
                    const refeicaoId =
                        `ref-${indiceDia + 1}-${indiceRefeicao + 1}`;

                    return {
                        id: refeicaoId,
                        dia_dieta_id: diaId,
                        tipo: refeicao.tipo,
                        horario: refeicao.horario ?? null,
                        ordem: indiceRefeicao + 1,

                        itens: refeicao.itens.map((item, indiceItem) => ({
                            id: `item-${refeicaoId}-${indiceItem + 1}`,
                            refeicao_id: refeicaoId,
                            alimento_id: item.alimento_id,
                            quantidade: item.quantidade,
                        })),
                    };
                }),
            };
        }),
    };
}

function roteiroDeCriacao(): RoteiroBanco {
    return {
        dieta: [
            { data: { id: 'dieta-1' } },
            { data: registroDoBanco() },
        ],
        dia_dieta: [
            { data: { id: 'dia-1' } },
            { data: { id: 'dia-2' } },
        ],
        refeicao: [
            { data: { id: 'ref-1-1' } },
            { data: { id: 'ref-1-2' } },
            { data: { id: 'ref-2-1' } },
        ],
        unidade_refeicao: [
            {},
            {},
            {},
        ],
    };
}
describe('DietaService — criação e leitura', () => {
    describe('create', () => {
        it('deve solicitar a criação de todos os registros com os vínculos corretos', async () => {
            const dto = criarDto();
            const { service, insercoes } = prepararService(
                roteiroDeCriacao(),
            );

            const resultado = await service.create(
                dto,
                'paciente-1',
                'nutri-1',
            );

            expect(insercoes('dieta')).toEqual([
                {
                    uuid_paciente: 'paciente-1',
                    uuid_nutricionista: 'nutri-1',
                    nome: 'Plano semanal',
                    descricao: 'Plano de teste',
                },
            ]);

            expect(insercoes('dia_dieta')).toEqual([
                { dieta_id: 'dieta-1', dia_da_semana: 1 },
                { dieta_id: 'dieta-1', dia_da_semana: 2 },
            ]);

            expect(insercoes('refeicao')).toEqual([
                {
                    dia_dieta_id: 'dia-1',
                    tipo: TIPO_REFEICAO.ALMOCO,
                    ordem: 1,
                    horario: '12:30',
                },
                {
                    dia_dieta_id: 'dia-1',
                    tipo: TIPO_REFEICAO.JANTAR,
                    ordem: 2,
                    horario: '19:00',
                },
                {
                    dia_dieta_id: 'dia-2',
                    tipo: TIPO_REFEICAO.CAFE_DA_MANHA,
                    ordem: 1,
                    horario: null,
                },
            ]);

            // Conferimos os campos centrais dos itens.
            // Unidade e substitutos ainda exigem testes próprios de persistência.
            expect(insercoes('unidade_refeicao')).toMatchObject([
                [
                    {
                        refeicao_id: 'ref-1-1',
                        alimento_id: 10,
                        quantidade: 150,
                    },
                    {
                        refeicao_id: 'ref-1-1',
                        alimento_id: 20,
                        quantidade: 80,
                    },
                ],
                [
                    {
                        refeicao_id: 'ref-1-2',
                        alimento_id: 30,
                        quantidade: 120,
                    },
                ],
                [
                    {
                        refeicao_id: 'ref-2-1',
                        alimento_id: 40,
                        quantidade: 75.5,
                    },
                ],
            ]);

            expect(resultado.id).toBe('dieta-1');
            expect(resultado.uuid_paciente).toBe('paciente-1');
            expect(resultado.uuid_nutricionista).toBe('nutri-1');
            expect(resultado.dias).toHaveLength(2);
        });

        it.each([
            'dieta',
            'dia_dieta',
            'refeicao',
            'unidade_refeicao',
        ])(
            'deve propagar uma falha ao inserir na tabela %s',
            async tabela => {
                const erro = new Error(`Falha na tabela ${tabela}`);
                const roteiro = roteiroDeCriacao();

                roteiro[tabela] = [{ error: erro }];

                const { service } = prepararService(roteiro);

                await expect(
                    service.create(criarDto(), 'paciente-1', 'nutri-1'),
                ).rejects.toBe(erro);
            },
        );

        it('deve sinalizar erro quando a dieta criada não for recuperada', async () => {
            const roteiro = roteiroDeCriacao();
            roteiro.dieta[1] = { data: null };

            const { service } = prepararService(roteiro);

            await expect(
                service.create(criarDto(), 'paciente-1', 'nutri-1'),
            ).rejects.toThrow('Erro ao criar a dieta.');
        });
    });

    describe('findById', () => {
        it('deve buscar pelo ID e devolver a hierarquia recebida', async () => {
            const registro = registroDoBanco();

            const { service, consultas } = prepararService({
                dieta: [{ data: registro }],
            });

            const resultado = await service.findById('dieta-1');

            expect(consultas[0].query.eq).toHaveBeenCalledWith(
                'id',
                'dieta-1',
            );

            expect(resultado).not.toBeNull();
            expect(resultado!.id).toBe('dieta-1');
            expect(resultado!.dias).toHaveLength(2);
            expect(resultado!.dias[0].refeicoes).toHaveLength(2);
            expect(resultado!.dias[1].refeicoes).toHaveLength(1);

            expect(
                resultado!.dias[0].refeicoes[0].itens,
            ).toEqual(registro.dias[0].refeicoes[0].itens);

            expect(
                resultado!.dias[0].refeicoes[1].itens,
            ).toEqual(registro.dias[0].refeicoes[1].itens);

            expect(
                resultado!.dias[1].refeicoes[0].itens,
            ).toEqual(registro.dias[1].refeicoes[0].itens);

            for (const dia of resultado!.dias) {
                for (const refeicao of dia.refeicoes) {
                    expect(refeicao).not.toHaveProperty('ordem');
                }
            }
        });

        it('deve retornar null quando a dieta não existir', async () => {
            const { service } = prepararService({
                dieta: [{ data: null }],
            });

            await expect(
                service.findById('inexistente'),
            ).resolves.toBeNull();
        });

        it('deve propagar um erro da busca', async () => {
            const erro = new Error('Falha ao buscar dieta');

            const { service } = prepararService({
                dieta: [{ error: erro }],
            });

            await expect(
                service.findById('dieta-1'),
            ).rejects.toBe(erro);
        });
    });

    describe('findAll', () => {
        it('deve solicitar o filtro pelo paciente e devolver as dietas recebidas', async () => {
            const primeira = registroDoBanco();
            const segunda = {
                ...registroDoBanco(),
                id: 'dieta-2',
                nome: 'Outro plano',
                dias: [],
            };

            const { service, consultas } = prepararService({
                dieta: [{ data: [primeira, segunda] }],
            });

            const resultado = await service.findAll('paciente-1');

            expect(consultas[0].query.eq).toHaveBeenCalledWith(
                'uuid_paciente',
                'paciente-1',
            );

            expect(consultas[0].query.order).toHaveBeenCalledWith(
                'criado_em',
                { ascending: false },
            );

            expect(resultado.map(dieta => dieta.id)).toEqual([
                'dieta-1',
                'dieta-2',
            ]);

            expect(resultado[0].dias).toHaveLength(2);
        });

        it.each([[], null])(
            'deve retornar lista vazia quando o banco devolver %j',
            async data => {
                const { service } = prepararService({
                    dieta: [{ data }],
                });

                await expect(
                    service.findAll('paciente-1'),
                ).resolves.toEqual([]);
            },
        );

        it('deve propagar um erro da listagem', async () => {
            const erro = new Error('Falha ao listar dietas');

            const { service } = prepararService({
                dieta: [{ error: erro }],
            });

            await expect(
                service.findAll('paciente-1'),
            ).rejects.toBe(erro);
        });
    });
});