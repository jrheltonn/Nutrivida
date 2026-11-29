import 'reflect-metadata';

import { describe, it, expect, vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';

import { DietaService } from '../src/dieta/dieta.service.js';
import type { SupabaseService } from '../src/supabase/supabase.service.js';
import type { CreateDietaDto } from '../src/dieta/dto/create-dieta.dto.js';
import type { Dieta } from '../src/dieta/entities/dieta.entity.js';
import { TIPO_REFEICAO } from '../src/dieta/entities/tipo_refeicao.entity.js';

type RespostaBanco = {
  data?: unknown;
  error?: unknown;
};

type RoteiroBanco = Record<string, RespostaBanco[]>;

function prepararService(roteiro: RoteiroBanco) {
  function criarQuery(resposta: RespostaBanco) {
    const resultado = {
      data: null,
      error: null,
      ...resposta,
    };

    const promessa = Promise.resolve(resultado);

    return {
      insert: vi.fn().mockReturnThis(),
      update: vi.fn().mockReturnThis(),
      delete: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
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
      throw new Error(`Falta uma resposta simulada para a tabela: ${tabela}`);
    }

    const query = criarQuery(resposta);
    consultas.push({ tabela, query });

    return query;
  });

  const supabaseMock = {
    getClient: () => ({ from }),
  };

  const service = new DietaService(supabaseMock as unknown as SupabaseService);

  return { service, from, consultas };
}

function criarDtoSubstituicao(): CreateDietaDto {
  return {
    nome: 'Plano substituído',
    descricao: 'Nova descrição',
    dias: [
      {
        dia_da_semana: 6,
        refeicoes: [
          {
            tipo: TIPO_REFEICAO.ALMOCO,
            horario: '13:00',
            itens: [
              {
                alimento_id: 10,
                quantidade: 200,
                unidade: 'g',
              },
              {
                alimento_id: 20,
                quantidade: 75.5,
                unidade: 'g',
              },
            ],
          },
          {
            tipo: TIPO_REFEICAO.JANTAR,
            horario: '20:00',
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
    ],
  };
}

// Resposta usada para simular a busca final.
// A leitura da hierarquia já é testada no arquivo do teste 5.
function dietaRetornada(): Dieta {
  return {
    id: 'dieta-1',
    uuid_paciente: 'paciente-1',
    uuid_nutricionista: 'nutri-1',
    nome: 'Plano substituído',
    descricao: 'Nova descrição',
    dias: [],
  };
}

function roteiroSubstituicao(): RoteiroBanco {
  return {
    dieta: [
      // Consulta inicial: a dieta existe.
      { data: { id: 'dieta-1' } },

      // Atualização de nome e descrição.
      {},
    ],
    dia_dieta: [
      // Exclusão dos dias antigos.
      {},

      // Criação do novo dia.
      { data: { id: 'dia-novo' } },
    ],
    refeicao: [{ data: { id: 'ref-nova-1' } }, { data: { id: 'ref-nova-2' } }],
    unidade_refeicao: [
      { data: { id: 'unidade-nova-1' } },
      { data: { id: 'unidade-nova-2' } },
      { data: { id: 'unidade-nova-3' } },
    ],
  };
}

describe('DietaService — alteração e exclusão', () => {
  describe('updateMetadados', () => {
    it('deve atualizar nome e descrição da dieta indicada', async () => {
      const { service, consultas } = prepararService({
        dieta: [{ data: { id: 'dieta-1' } }],
      });

      const retorno = dietaRetornada();

      const busca = vi.spyOn(service, 'findById').mockResolvedValue(retorno);

      const resultado = await service.updateMetadados('dieta-1', {
        nome: 'Plano substituído',
        descricao: 'Nova descrição',
      });

      expect(consultas[0].query.update).toHaveBeenCalledWith({
        nome: 'Plano substituído',
        descricao: 'Nova descrição',
        atualizado_em: expect.any(String),
      });

      expect(consultas[0].query.eq).toHaveBeenCalledWith('id', 'dieta-1');

      expect(busca).toHaveBeenCalledWith('dieta-1');
      expect(resultado).toBe(retorno);
    });

    it('deve retornar null quando nenhuma dieta for atualizada', async () => {
      const { service } = prepararService({
        dieta: [{ data: null }],
      });

      const busca = vi.spyOn(service, 'findById');

      await expect(
        service.updateMetadados('inexistente', {
          nome: 'Novo nome',
        }),
      ).resolves.toBeNull();

      expect(busca).not.toHaveBeenCalled();
    });

    it('deve propagar erro da atualização sem executar a busca final', async () => {
      const erro = new Error('Falha ao atualizar');

      const { service } = prepararService({
        dieta: [{ error: erro }],
      });

      const busca = vi.spyOn(service, 'findById');

      await expect(
        service.updateMetadados('dieta-1', {
          nome: 'Novo nome',
        }),
      ).rejects.toBe(erro);

      expect(busca).not.toHaveBeenCalled();
    });
  });

  describe('replace', () => {
    it('deve remover os dias antigos e inserir o novo conteúdo com os vínculos corretos', async () => {
      const { service, consultas } = prepararService(roteiroSubstituicao());

      const retorno = dietaRetornada();

      const busca = vi.spyOn(service, 'findById').mockResolvedValue(retorno);

      const resultado = await service.replace(
        'dieta-1',
        criarDtoSubstituicao(),
      );

      const dietas = consultas.filter(
        (consulta) => consulta.tabela === 'dieta',
      );

      const dias = consultas.filter(
        (consulta) => consulta.tabela === 'dia_dieta',
      );

      const refeicoes = consultas.filter(
        (consulta) => consulta.tabela === 'refeicao',
      );

      const itens = consultas.filter(
        (consulta) => consulta.tabela === 'unidade_refeicao',
      );

      expect(dietas).toHaveLength(2);

      expect(dietas[0].query.eq).toHaveBeenCalledWith('id', 'dieta-1');

      expect(dietas[1].query.update).toHaveBeenCalledWith({
        nome: 'Plano substituído',
        descricao: 'Nova descrição',
        atualizado_em: expect.any(String),
      });

      expect(dietas[1].query.eq).toHaveBeenCalledWith('id', 'dieta-1');

      expect(dias).toHaveLength(2);

      expect(dias[0].query.delete).toHaveBeenCalledOnce();
      expect(dias[0].query.eq).toHaveBeenCalledWith('dieta_id', 'dieta-1');

      expect(dias[1].query.insert).toHaveBeenCalledWith({
        dieta_id: 'dieta-1',
        dia_da_semana: 6,
      });

      expect(refeicoes).toHaveLength(2);

      expect(refeicoes[0].query.insert).toHaveBeenCalledWith({
        dia_dieta_id: 'dia-novo',
        tipo: TIPO_REFEICAO.ALMOCO,
        ordem: 1,
        horario: '13:00',
      });

      expect(refeicoes[1].query.insert).toHaveBeenCalledWith({
        dia_dieta_id: 'dia-novo',
        tipo: TIPO_REFEICAO.JANTAR,
        ordem: 2,
        horario: '20:00',
      });

      expect(itens).toHaveLength(3);

      expect(itens[0].query.insert).toHaveBeenCalledWith({
        refeicao_id: 'ref-nova-1',
        alimento_id: 10,
        quantidade: 200,
      });
      expect(itens[1].query.insert).toHaveBeenCalledWith({
        refeicao_id: 'ref-nova-1',
        alimento_id: 20,
        quantidade: 75.5,
      });

      expect(itens[2].query.insert).toHaveBeenCalledWith({
        refeicao_id: 'ref-nova-2',
        alimento_id: 30,
        quantidade: 120,
      });

      expect(busca).toHaveBeenCalledWith('dieta-1');
      expect(resultado).toBe(retorno);
    });

    it('deve retornar null sem alterar outras tabelas quando a dieta não existir', async () => {
      const { service, from, consultas } = prepararService({
        dieta: [{ data: null }],
      });

      const busca = vi.spyOn(service, 'findById');

      await expect(
        service.replace('inexistente', criarDtoSubstituicao()),
      ).resolves.toBeNull();

      expect(from).toHaveBeenCalledTimes(1);
      expect(consultas[0].query.update).not.toHaveBeenCalled();
      expect(busca).not.toHaveBeenCalled();
    });

    it.each([
      ['dieta', 0],
      ['dieta', 1],
      ['dia_dieta', 0],
      ['dia_dieta', 1],
      ['refeicao', 0],
      ['unidade_refeicao', 0],
    ] as const)(
      'deve propagar erro da tabela %s na consulta de índice %i',
      async (tabela, indice) => {
        const erro = new Error(`Falha em ${tabela}, consulta ${indice}`);

        const roteiro = roteiroSubstituicao();
        roteiro[tabela][indice] = { error: erro };

        const { service } = prepararService(roteiro);

        const busca = vi
          .spyOn(service, 'findById')
          .mockResolvedValue(dietaRetornada());

        await expect(
          service.replace('dieta-1', criarDtoSubstituicao()),
        ).rejects.toBe(erro);

        expect(busca).not.toHaveBeenCalled();
      },
    );
  });

  describe('remove', () => {
    it('deve solicitar a exclusão da dieta indicada', async () => {
      const { service, consultas } = prepararService({
        dieta: [{ data: { id: 'dieta-1' } }],
      });

      await expect(service.remove('dieta-1')).resolves.toBeUndefined();

      expect(consultas[0].query.delete).toHaveBeenCalledOnce();

      expect(consultas[0].query.eq).toHaveBeenCalledWith('id', 'dieta-1');
    });

    it('deve lançar NotFoundException quando nenhuma dieta for excluída', async () => {
      const { service } = prepararService({
        dieta: [{ data: null }],
      });

      await expect(service.remove('inexistente')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('deve propagar erro da exclusão', async () => {
      const erro = new Error('Falha ao excluir');

      const { service } = prepararService({
        dieta: [{ error: erro }],
      });

      await expect(service.remove('dieta-1')).rejects.toBe(erro);
    });
  });
});

describe('DietaService.replace — substitutos na versão atual', () => {
  function dtoComSubstitutos() {
    const dto = criarDtoSubstituicao();
    dto.dias[0].refeicoes[0].itens[0].substitutos = [
      { alimentoId: 50, quantidade: 100 },
      { alimentoId: 60, quantidade: 75.5 },
    ];
    dto.dias[0].refeicoes[0].itens[1].substitutos = [
      { alimentoId: 70, quantidade: 80 },
    ];
    return dto;
  }

  it('associa os novos substitutos aos IDs das novas unidades', async () => {
    const roteiro = roteiroSubstituicao();
    roteiro.substituto_refeicao = [{}, {}];
    const { service, consultas } = prepararService(roteiro);
    const retorno = dietaRetornada();
    vi.spyOn(service, 'findById').mockResolvedValue(retorno);
    await expect(service.replace('dieta-1', dtoComSubstitutos())).resolves.toBe(
      retorno,
    );
    const substitutos = consultas.filter(
      (consulta) => consulta.tabela === 'substituto_refeicao',
    );
    expect(substitutos).toHaveLength(2);
    expect(substitutos[0].query.insert).toHaveBeenCalledWith([
      {
        unidade_refeicao_id: 'unidade-nova-1',
        alimento_id: 50,
        quantidade: 100,
      },
      {
        unidade_refeicao_id: 'unidade-nova-1',
        alimento_id: 60,
        quantidade: 75.5,
      },
    ]);
    expect(substitutos[1].query.insert).toHaveBeenCalledWith([
      {
        unidade_refeicao_id: 'unidade-nova-2',
        alimento_id: 70,
        quantidade: 80,
      },
    ]);
  });

  it.each([0, 1])(
    'propaga falha no lote de substitutos %i e não busca resultado de sucesso',
    async (indice) => {
      const erro = new Error('Falha ao substituir alimentos');
      const roteiro = roteiroSubstituicao();
      roteiro.substituto_refeicao = [{}, {}];
      roteiro.substituto_refeicao[indice] = { error: erro };
      const { service } = prepararService(roteiro);
      const busca = vi
        .spyOn(service, 'findById')
        .mockResolvedValue(dietaRetornada());
      await expect(
        service.replace('dieta-1', dtoComSubstitutos()),
      ).rejects.toBe(erro);
      expect(busca).not.toHaveBeenCalled();
    },
  );

  it('não solicita substitutos quando o novo conteúdo não os possui', async () => {
    const { service, from } = prepararService(roteiroSubstituicao());
    vi.spyOn(service, 'findById').mockResolvedValue(dietaRetornada());
    await service.replace('dieta-1', criarDtoSubstituicao());
    expect(from).not.toHaveBeenCalledWith('substituto_refeicao');
  });
});
