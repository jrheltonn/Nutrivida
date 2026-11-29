import 'reflect-metadata';

import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach,
} from 'vitest';

import {
    BadRequestException,
    NotFoundException,
} from '@nestjs/common';

import {
    HarrisBenedict,
    MifflinStJeor,
} from '../src/gasto-energetico/formula.strategy.js';

import { GastoEnergeticoService } from '../src/gasto-energetico/gasto-energetico.service.js';

import type { GastoEnergeticoDto } from '../src/gasto-energetico/dto/gasto-energetico.dto.js';
import type { GastoEnergeticoUpdateDto } from '../src/gasto-energetico/dto/gasto-energetico-update.dto.js';
import type { SupabaseService } from '../src/supabase/supabase.service.js';

const PACIENTE_ID = '00000000-0000-4000-8000-000000000001';
const DATA_TESTE = '2026-11-30T12:00:00.000Z';

type RespostaBanco = {
    data?: unknown;
    error?: unknown;
};

function prepararService(respostas: RespostaBanco[] = []) {
    function criarQuery(resposta: RespostaBanco) {
        const resultado = {
            data: null,
            error: null,
            ...resposta,
        };

        return {
            select: vi.fn().mockReturnThis(),
            insert: vi.fn().mockReturnThis(),
            update: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            order: vi.fn().mockReturnThis(),
            limit: vi.fn().mockReturnThis(),

            single: vi.fn().mockResolvedValue(resultado),
            maybeSingle: vi.fn().mockResolvedValue(resultado),
        };
    }

    const consultas: ReturnType<typeof criarQuery>[] = [];

    const from = vi.fn((tabela: string) => {
        const resposta = respostas.shift();

        if (resposta === undefined) {
            throw new Error(
                `Falta resposta simulada para a tabela: ${tabela}`,
            );
        }

        const query = criarQuery(resposta);
        consultas.push(query);

        return query;
    });

    const supabaseMock = {
        getClient: () => ({ from }),
    };

    const service = new GastoEnergeticoService(
        supabaseMock as unknown as SupabaseService,
    );

    return { service, from, consultas };
}

function criarBase(): GastoEnergeticoDto {
    return {
        uuid_paciente: PACIENTE_ID,
        peso_kg: 70,
        altura_cm: 175,
        idade_anos: 30,
        sexo_calculo: 'M',
        metodo: 'MifflinStJeor',
    };
}

function criarAtualizacao(): GastoEnergeticoUpdateDto {
    return {
        ...criarBase(),

        // Valores antigos que devem ser recalculados pelo service.
        tmb_kcal: 9999,
        get_kcal: 9999,
    };
}

beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(DATA_TESTE));
});

afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
});

describe('Fórmulas de gasto energético', () => {
    describe('HarrisBenedict', () => {
        it.each([
            ['M', 1695.667],
            ['F', 1507.133],
        ] as const)(
            'deve calcular a TMB para sexo %s',
            (sexo, esperado) => {
                const formula = new HarrisBenedict();

                const resultado = formula.calcular({
                    peso: 70,
                    altura: 175,
                    idade: 30,
                    sexo,
                });

                expect(resultado).toBeCloseTo(esperado, 3);
            },
        );
    });

    describe('MifflinStJeor', () => {
        it.each([
            ['M', 1648.75],
            ['F', 1482.75],
        ] as const)(
            'deve calcular a TMB para sexo %s',
            (sexo, esperado) => {
                const formula = new MifflinStJeor();

                const resultado = formula.calcular({
                    peso: 70,
                    altura: 175,
                    idade: 30,
                    sexo,
                });

                expect(resultado).toBeCloseTo(esperado, 3);
            },
        );
    });
});

describe('GastoEnergeticoService — busca', () => {
    it('deve solicitar o cálculo mais recente do paciente informado', async () => {
        const dados = criarBase();

        const { service, from, consultas } = prepararService([
            { data: dados },
        ]);

        const resultado = await service.buscarDados(PACIENTE_ID);

        expect(from).toHaveBeenCalledWith(
            'calculo_gasto_energetico',
        );

        expect(consultas[0].eq).toHaveBeenCalledWith(
            'uuid_paciente',
            PACIENTE_ID,
        );

        expect(consultas[0].order).toHaveBeenCalledWith(
            'data_calculo',
            { ascending: false },
        );

        expect(consultas[0].limit).toHaveBeenCalledWith(1);
        expect(resultado).toEqual(dados);
    });

    it('deve lançar NotFoundException quando não houver cálculo', async () => {
        const { service } = prepararService([
            { data: null },
        ]);

        await expect(
            service.buscarDados(PACIENTE_ID),
        ).rejects.toThrow(NotFoundException);
    });

    it('deve propagar erro da busca', async () => {
        const erro = new Error('Falha ao buscar cálculo');

        const { service } = prepararService([
            { error: erro },
        ]);

        await expect(
            service.buscarDados(PACIENTE_ID),
        ).rejects.toBe(erro);
    });
});

describe('GastoEnergeticoService — calcular', () => {
    it.each([
        ['HarrisBenedict', 'M', 1695.667, 2628.28385],
        ['HarrisBenedict', 'F', 1507.133, 2336.05615],
        ['MifflinStJeor', 'M', 1648.75, 2555.5625],
        ['MifflinStJeor', 'F', 1482.75, 2298.2625],
    ] as const)(
        'deve usar %s para sexo %s e aplicar o fator padrão',
        async (metodo, sexo, tmbEsperada, getEsperado) => {
            const dados = criarBase();
            dados.metodo = metodo;
            dados.sexo_calculo = sexo;

            const { service } = prepararService([
                { data: dados },
            ]);

            const resultado = await service.calcular(PACIENTE_ID);

            expect(resultado.uuid_paciente).toBe(PACIENTE_ID);
            expect(resultado.metodo).toBe(metodo);
            expect(resultado.sexo_calculo).toBe(sexo);

            expect(resultado.tmb_kcal).toBeCloseTo(
                tmbEsperada,
                3,
            );

            expect(resultado.get_kcal).toBeCloseTo(
                getEsperado,
                5,
            );

            expect(resultado.nivel_atividade).toBe('Moderado');
            expect(resultado.fator_atividade).toBe(1.55);
            expect(resultado.data_calculo).toBe(DATA_TESTE);
        },
    );

    it('deve rejeitar método de cálculo desconhecido', async () => {
        const dados = criarBase();
        dados.metodo = 'MetodoInexistente';

        const { service } = prepararService([
            { data: dados },
        ]);

        await expect(
            service.calcular(PACIENTE_ID),
        ).rejects.toThrow(BadRequestException);
    });
});

describe('GastoEnergeticoService — atualizar', () => {
    it('deve aplicar o fator de atividade informado', () => {
        const { service, from } = prepararService();

        const dto = criarAtualizacao();
        dto.nivel_atividade = 'Leve';
        dto.fator_atividade = 1.2;

        const resultado = service.atualizar(dto);

        expect(resultado.tmb_kcal).toBeCloseTo(1648.75, 3);
        expect(resultado.get_kcal).toBeCloseTo(1978.5, 3);
        expect(resultado.nivel_atividade).toBe('Leve');
        expect(resultado.fator_atividade).toBe(1.2);

        // Este método calcula em memória, sem consultar o banco.
        expect(from).not.toHaveBeenCalled();
    });

    it('deve usar os padrões quando atividade e fator forem omitidos', () => {
        const { service } = prepararService();

        const resultado = service.atualizar(
            criarAtualizacao(),
        );

        expect(resultado.nivel_atividade).toBe('Moderado');
        expect(resultado.fator_atividade).toBe(1.55);
        expect(resultado.get_kcal).toBeCloseTo(2555.5625, 5);
    });

    it('deve recalcular usando o peso atualizado', () => {
        const { service } = prepararService();

        const dto = criarAtualizacao();
        dto.peso_kg = 80;

        const resultado = service.atualizar(dto);

        expect(resultado.tmb_kcal).toBeCloseTo(1748.75, 3);
        expect(resultado.get_kcal).toBeCloseTo(2710.5625, 5);
    });

    it('deve rejeitar método desconhecido na atualização', () => {
        const { service } = prepararService();

        const dto = criarAtualizacao();
        dto.metodo = 'MetodoInexistente';

        expect(
            () => service.atualizar(dto),
        ).toThrow(BadRequestException);
    });

    it('não deve alterar o objeto recebido', () => {
        const { service } = prepararService();

        const dto = criarAtualizacao();
        const original = structuredClone(dto);

        const resultado = service.atualizar(dto);

        expect(dto).toEqual(original);
        expect(resultado).not.toBe(dto);
        expect(resultado.tmb_kcal).toBeCloseTo(1648.75, 3);
        expect(resultado.data_calculo).toBe(DATA_TESTE);
    });
});

describe('GastoEnergeticoService — salvar', () => {
    it('deve recalcular e solicitar atualização do registro correto', async () => {
        const dto = criarAtualizacao();

        const retorno: GastoEnergeticoUpdateDto = {
            ...criarBase(),
            data_calculo: DATA_TESTE,
            nivel_atividade: 'Moderado',
            fator_atividade: 1.55,
            tmb_kcal: 1648.75,
            get_kcal: 2555.5625,
        };

        const { service, from, consultas } = prepararService([
            { data: { uuid: 'registro-7' } },
            { data: retorno },
        ]);

        const resultado = await service.salvar(dto);

        expect(from).toHaveBeenNthCalledWith(
            1,
            'calculo_gasto_energetico',
        );

        expect(from).toHaveBeenNthCalledWith(
            2,
            'calculo_gasto_energetico',
        );

        expect(consultas[0].eq).toHaveBeenCalledWith(
            'uuid_paciente',
            PACIENTE_ID,
        );

        expect(consultas[0].order).toHaveBeenCalledWith(
            'data_calculo',
            { ascending: false },
        );

        expect(consultas[0].limit).toHaveBeenCalledWith(1);

        expect(consultas[1].eq).toHaveBeenCalledWith(
            'uuid',
            'registro-7',
        );

        const dadosEnviados =
            consultas[1].update.mock.calls[0][0] as GastoEnergeticoUpdateDto;

        expect(dadosEnviados.uuid_paciente).toBe(PACIENTE_ID);
        expect(dadosEnviados.metodo).toBe('MifflinStJeor');
        expect(dadosEnviados.peso_kg).toBe(70);
        expect(dadosEnviados.altura_cm).toBe(175);
        expect(dadosEnviados.idade_anos).toBe(30);
        expect(dadosEnviados.sexo_calculo).toBe('M');

        expect(dadosEnviados.tmb_kcal).toBeCloseTo(1648.75, 3);
        expect(dadosEnviados.get_kcal).toBeCloseTo(2555.5625, 5);
        expect(dadosEnviados.data_calculo).toBe(DATA_TESTE);

        expect(resultado).toEqual(retorno);
    });

    it('não deve atualizar quando não existir registro para o paciente', async () => {
        const { service, from, consultas } = prepararService([
            { data: null },
        ]);

        await expect(
            service.salvar(criarAtualizacao()),
        ).rejects.toThrow(NotFoundException);

        expect(from).toHaveBeenCalledOnce();
        expect(consultas[0].update).not.toHaveBeenCalled();
    });

    it.each([0, 1])(
        'deve propagar erro na consulta de índice %i',
        async indice => {
            const erro = new Error('Falha no salvamento');

            const respostas: RespostaBanco[] = [
                { data: { uuid: 'registro-7' } },
                { data: criarAtualizacao() },
            ];

            respostas[indice] = { error: erro };

            const { service } = prepararService(respostas);

            await expect(
                service.salvar(criarAtualizacao()),
            ).rejects.toBe(erro);
        },
    );
});

describe('GastoEnergeticoService — criação inicial', () => {
    it('deve encaminhar o paciente correto na criação do registro', async () => {
        const retorno = criarAtualizacao();

        const { service, from, consultas } = prepararService([
            { data: retorno },
        ]);

        const resultado = await service.criar(PACIENTE_ID);

        expect(from).toHaveBeenCalledWith(
            'calculo_gasto_energetico',
        );

        // Verifica a associação, não a correção dos valores fixos atuais.
        expect(consultas[0].insert).toHaveBeenCalledWith(
            expect.objectContaining({
                uuid_paciente: PACIENTE_ID,
                data_calculo: DATA_TESTE,
            }),
        );

        expect(resultado).toEqual(retorno);
    });

    it('deve propagar erro da criação inicial', async () => {
        const erro = new Error('Falha ao criar registro');

        const { service } = prepararService([
            { error: erro },
        ]);

        await expect(
            service.criar(PACIENTE_ID),
        ).rejects.toBe(erro);
    });

    it.todo(
        'criar deve utilizar os dados reais do paciente, substituindo os valores fixos atuais',
    );
});