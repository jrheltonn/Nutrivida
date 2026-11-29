import 'reflect-metadata';

import { describe, it, expect, vi, afterEach } from 'vitest';

import { AlimentoService } from '../src/alimento/alimento.service.js';
import { AlimentoController } from '../src/alimento/alimento.controller.js';

import type { SupabaseService } from '../src/supabase/supabase.service.js';
import type { CreateAlimentoDto } from '../src/alimento/dto/create-alimento.dto.js';

// Dados fictícios usados apenas nos testes.
function criarAlimentos(): CreateAlimentoDto[] {
    return [
        {
            id_alimento: 10,
            descricao: 'Alimento A',
            energia_kcal: 200,
            proteina_g: 10,
            lipidios_g: 4,
            carboidratos_g: 31,
        },
        {
            id_alimento: 20,
            descricao: 'Alimento B',
            energia_kcal: 150,
            proteina_g: 8,
            lipidios_g: 2,
            carboidratos_g: 25,
        },
    ];
}

function prepararService(
    dados: CreateAlimentoDto[] = [],
    erro: unknown = null,
) {
    const select = vi.fn().mockResolvedValue({
        data: dados,
        error: erro,
    });

    const from = vi.fn().mockReturnValue({ select });
    const getClient = vi.fn().mockReturnValue({ from });

    const service = new AlimentoService(
        { getClient } as unknown as SupabaseService,
    );

    return { service, getClient, from, select };
}

function prepararController(dados: CreateAlimentoDto[] = []) {
    const findAll = vi
        .fn<AlimentoService['findAll']>()
        .mockResolvedValue(dados);

    const controller = new AlimentoController(
        { findAll } as unknown as AlimentoService,
    );

    return { controller, findAll };
}

afterEach(() => {
    vi.restoreAllMocks();
});

describe('AlimentoService', () => {
    it('deve consultar a tabela alimento e devolver os dados recebidos', async () => {
        const alimentos = criarAlimentos();

        const {
            service,
            getClient,
            from,
            select,
        } = prepararService(alimentos);

        const resultado = await service.findAll();

        expect(getClient).toHaveBeenCalledOnce();
        expect(from).toHaveBeenCalledWith('alimento');
        expect(select).toHaveBeenCalledOnce();

        expect(resultado).toEqual(alimentos);
        expect(resultado).toHaveLength(2);
    });

    it('deve solicitar os campos necessários ao plano alimentar', async () => {
        const { service, select } = prepararService(criarAlimentos());

        await service.findAll();

        const consulta = select.mock.calls[0][0] as string;

        const campos = consulta
            .split(',')
            .map(campo => campo.trim())
            .filter(campo => campo.length > 0);

        expect(campos).toEqual(
            expect.arrayContaining([
                'id_alimento',
                'descricao',
                'energia_kcal',
                'proteina_g',
                'lipidios_g',
                'carboidratos_g',
            ]),
        );
    });

    it('deve retornar lista vazia quando a consulta não encontrar alimentos', async () => {
        const { service } = prepararService([]);

        await expect(
            service.findAll(),
        ).resolves.toEqual([]);
    });

    it('deve propagar o erro informado pelo Supabase', async () => {
        const erro = {
            code: 'ERRO_TESTE',
            message: 'Falha ao consultar alimentos',
        };

        const { service } = prepararService([], erro);

        // Evita imprimir no terminal um erro provocado pelo próprio teste.
        vi.spyOn(console, 'error').mockImplementation(() => {});

        await expect(
            service.findAll(),
        ).rejects.toBe(erro);
    });
});

describe('AlimentoController', () => {
    it('deve chamar o service e devolver os alimentos sem alterar seus dados', async () => {
        const alimentos = criarAlimentos();
        const original = structuredClone(alimentos);

        const { controller, findAll } =
            prepararController(alimentos);

        const resultado = await controller.findAll();

        expect(findAll).toHaveBeenCalledOnce();
        expect(resultado).toEqual(original);
        expect(alimentos).toEqual(original);
    });

    it('deve devolver lista vazia quando o service não retornar alimentos', async () => {
        const { controller, findAll } = prepararController([]);

        await expect(
            controller.findAll(),
        ).resolves.toEqual([]);

        expect(findAll).toHaveBeenCalledOnce();
    });

    it('deve propagar um erro lançado pelo service', async () => {
        const { controller, findAll } = prepararController();

        const erro = new Error('Falha no serviço de alimentos');
        findAll.mockRejectedValue(erro);

        await expect(
            controller.findAll(),
        ).rejects.toBe(erro);
    });
});