import { describe, expect, it } from 'vitest';
import { ConsultaService, horariosSeSobrepoem } from './consulta.service.js';

describe('horariosSeSobrepoem', () => {
  it('detects an appointment at the exact same time', () => {
    expect(horariosSeSobrepoem('09:00', '10:00', '09:00', '10:00')).toBe(true);
  });

  it('detects partially overlapping appointments', () => {
    expect(horariosSeSobrepoem('09:30', '10:30', '09:00', '10:00')).toBe(true);
  });

  it('allows appointments that start when the previous one ends', () => {
    expect(horariosSeSobrepoem('10:00', '11:00', '09:00', '10:00')).toBe(false);
  });
});

import {
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
// Se o Jest rodar em ESM (type: module), descomente:
// import { jest, describe, it, expect, afterEach } from '@jest/globals';

// IMPORT DO SERVICE: tente nesta ordem até o erro TS2307 sumir
// 1) reinicie o TS Server (Ctrl+Shift+P > "TypeScript: Restart TS Server")
// 2) se continuar, use sem extensão
type Result = { data?: any; error?: { message: string } | null };
type Op = { method: string; args: any[] };
type Call = { table: string; ops: Op[] };

/**
 * Fake do client do Supabase.
 * - script[tabela] é uma fila: cada from(tabela) consome o próximo resultado.
 * - O builder é encadeável e "thenable" (await direto na query funciona).
 */
function makeSupabase(script: Record<string, Result[]> = {}) {
  const calls: Call[] = [];

  const from = vitest.fn((table: string) => {
    const result = script[table]?.shift() ?? {};
    const final = { data: null, error: null, ...result };
    const call: Call = { table, ops: [] };
    calls.push(call);

    const builder: any = {};
    const chain = [
      'select', 'insert', 'update', 'delete',
      'eq', 'gte', 'in', 'not', 'order', 'limit',
    ];
    for (const method of chain) {
      builder[method] = vitest.fn((...args: any[]) => {
        call.ops.push({ method, args });
        return builder;
      });
    }
    for (const method of ['single', 'maybeSingle']) {
      builder[method] = vitest.fn((...args: any[]) => {
        call.ops.push({ method, args });
        return Promise.resolve(final);
      });
    }
    builder.then = (resolve: any, reject: any) =>
      Promise.resolve(final).then(resolve, reject);

    return builder;
  });

  const supabaseService = { getClient: () => ({ from }) } as any;
  const service = new ConsultaService(supabaseService);
  return { service, from, calls };
}

/** Argumentos de todas as chamadas de um método numa query. */
const argsOf = (call: Call, method: string): any[][] =>
  call.ops.filter((o) => o.method === method).map((o) => o.args);

const consulta = (overrides: Record<string, any> = {}) => ({
  id_consulta: 1,
  uuid_paciente: 'paciente-1',
  uuid_nutricionista: 'nutri-1',
  data_consulta: '2026-12-10',
  horario_inicio: '14:00:00',
  horario_fim: '15:00:00',
  local: 'Consultório 1',
  ...overrides,
});

const erro = (message = 'boom') => ({ message });

describe('ConsultaService', () => {
  afterEach(() => {
    vitest.useRealTimers();
  });

  describe('create', () => {
    it('deve inserir o DTO na tabela consulta e retornar a linha criada', async () => {
      const criada = consulta();
      const { service, calls } = makeSupabase({
        consulta: [{ data: [] }, { data: criada }],
      });
      const dto = {
        uuid_paciente: 'paciente-1',
        uuid_nutricionista: 'nutri-1',
        data_consulta: '2026-12-10',
        horario_inicio: '14:00',
        horario_fim: '15:00',
      } as any;

      const result = await service.create(dto);

      expect(calls[1].table).toBe('consulta');
      expect(argsOf(calls[1], 'insert')).toEqual([[dto]]);
      expect(result).toEqual(criada);
    });

    it('não deve gerar id no service (o id vem do banco)', async () => {
      const { service, calls } = makeSupabase({
        consulta: [{ data: [] }, { data: consulta({ id_consulta: 99 }) }],
      });

      const result = await service.create({
        uuid_paciente: 'paciente-1',
        uuid_nutricionista: 'nutri-1',
        data_consulta: '2026-12-10',
        horario_inicio: '14:00',
        horario_fim: '15:00',
      } as any);

      expect(argsOf(calls[1], 'insert')[0][0]).not.toHaveProperty('id_consulta');
      expect(result.id_consulta).toBe(99);
    });

    it('deve lançar BadRequestException com a mensagem do banco', async () => {
      const { service } = makeSupabase({
        consulta: [
          { data: [] },
          { error: erro('violates check constraint') },
        ],
      });

      const promise = service.create({
        uuid_paciente: 'paciente-1',
        uuid_nutricionista: 'nutri-1',
        data_consulta: '2026-12-10',
        horario_inicio: '14:00',
        horario_fim: '15:00',
      } as any);

      await expect(promise).rejects.toBeInstanceOf(BadRequestException);
      await expect(promise).rejects.toThrow(
        'Erro ao criar consulta: violates check constraint',
      );
    });
  });

  describe('findAll', () => {
    it('deve retornar todas as consultas', async () => {
      const lista = [consulta({ id_consulta: 1 }), consulta({ id_consulta: 2 })];
      const { service, calls } = makeSupabase({ consulta: [{ data: lista }] });

      await expect(service.findAll()).resolves.toEqual(lista);
      expect(calls[0].table).toBe('consulta');
    });

    it('deve retornar lista vazia quando data é null', async () => {
      const { service } = makeSupabase({ consulta: [{ data: null }] });

      await expect(service.findAll()).resolves.toEqual([]);
    });

    it('deve lançar InternalServerErrorException em caso de erro', async () => {
      const { service } = makeSupabase({ consulta: [{ error: erro() }] });

      const promise = service.findAll();

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);
      await expect(promise).rejects.toThrow('Erro ao buscar consultas: boom');
    });
  });

  describe('findOne', () => {
    it('deve buscar pelo id_consulta e retornar a consulta', async () => {
      const alvo = consulta({ id_consulta: 7 });
      const { service, calls } = makeSupabase({ consulta: [{ data: alvo }] });

      const result = await service.findOne('7');

      expect(argsOf(calls[0], 'eq')).toEqual([['id_consulta', '7']]);
      expect(result).toEqual(alvo);
    });

    it('deve lançar NotFoundException (com o id na mensagem) quando não existe', async () => {
      const { service } = makeSupabase({ consulta: [{ data: null }] });

      const promise = service.findOne('999');

      await expect(promise).rejects.toBeInstanceOf(NotFoundException);
      await expect(promise).rejects.toThrow(
        'Consulta com o ID 999 não foi encontrada.',
      );
    });

    it('deve lançar InternalServerErrorException em caso de erro do banco', async () => {
      const { service } = makeSupabase({ consulta: [{ error: erro() }] });

      await expect(service.findOne('1')).rejects.toBeInstanceOf(
        InternalServerErrorException,
      );
    });
  });

  describe('findByNutricionistaNoDia', () => {
    it('deve filtrar por nutricionista e pela data informada', async () => {
      const lista = [consulta()];
      const { service, calls } = makeSupabase({ consulta: [{ data: lista }] });

      const result = await service.findByNutricionistaNoDia('nutri-1', '2026-12-10');

      expect(argsOf(calls[0], 'eq')).toEqual([
        ['uuid_nutricionista', 'nutri-1'],
        ['data_consulta', '2026-12-10'],
      ]);
      expect(result).toEqual(lista);
    });

    it('não filtra por data quando ela não é informada (devolve todas do nutricionista)', async () => {
      const { service, calls } = makeSupabase({ consulta: [{ data: [] }] });

      await service.findByNutricionistaNoDia('nutri-1');

      expect(argsOf(calls[0], 'eq')).toEqual([['uuid_nutricionista', 'nutri-1']]);
    });

    it('deve retornar lista vazia quando data é null', async () => {
      const { service } = makeSupabase({ consulta: [{ data: null }] });

      await expect(service.findByNutricionistaNoDia('nutri-1')).resolves.toEqual([]);
    });

    it('deve lançar InternalServerErrorException em caso de erro', async () => {
      const { service } = makeSupabase({ consulta: [{ error: erro() }] });

      await expect(
        service.findByNutricionistaNoDia('nutri-1', '2026-12-10'),
      ).rejects.toThrow('Erro ao buscar consultas por nutricionista: boom');
    });
  });

  describe('listarConsultasDeHoje', () => {
    it('deve usar a data civil de Brasília, não a do UTC', async () => {
      // 01:00Z de 27/11 = 22:00 de 26/11 em Brasília
      vitest.useFakeTimers().setSystemTime(new Date('2026-11-27T01:00:00.000Z'));
      const { service, calls } = makeSupabase({ consulta: [{ data: [] }] });

      await service.listarConsultasDeHoje('nutri-1');

      expect(argsOf(calls[0], 'eq')).toEqual([
        ['uuid_nutricionista', 'nutri-1'],
        ['data_consulta', '2026-11-26'],
      ]);
    });

    it('deve ordenar por horário de início crescente', async () => {
      const { service, calls } = makeSupabase({ consulta: [{ data: [] }] });

      await service.listarConsultasDeHoje('nutri-1');

      expect(argsOf(calls[0], 'order')).toEqual([
        ['horario_inicio', { ascending: true }],
      ]);
    });

    it('deve retornar [] e não consultar usuários quando não há consultas', async () => {
      const { service, from } = makeSupabase({ consulta: [{ data: [] }] });

      await expect(service.listarConsultasDeHoje('nutri-1')).resolves.toEqual([]);
      expect(from).toHaveBeenCalledTimes(1);
    });

    it('deve anexar o nome de cada paciente à sua consulta', async () => {
      const c1 = consulta({ id_consulta: 1, uuid_paciente: 'p1' });
      const c2 = consulta({ id_consulta: 2, uuid_paciente: 'p2' });
      const { service } = makeSupabase({
        consulta: [{ data: [c1, c2] }],
        usuario: [
          {
            data: [
              { uuid: 'p1', nome: 'Ana' },
              { uuid: 'p2', nome: 'Bia' },
            ],
          },
        ],
      });

      const result = await service.listarConsultasDeHoje('nutri-1');

      expect(result.map((r) => r.nome_paciente)).toEqual(['Ana', 'Bia']);
      expect(result[0]).toMatchObject(c1);
    });

    it('deve buscar os nomes sem repetir pacientes', async () => {
      const { service, calls } = makeSupabase({
        consulta: [
          {
            data: [
              consulta({ id_consulta: 1, uuid_paciente: 'p1' }),
              consulta({ id_consulta: 2, uuid_paciente: 'p1' }),
              consulta({ id_consulta: 3, uuid_paciente: 'p2' }),
            ],
          },
        ],
        usuario: [{ data: [] }],
      });

      await service.listarConsultasDeHoje('nutri-1');

      const usuarioCall = calls.find((c) => c.table === 'usuario')!;
      expect(argsOf(usuarioCall, 'in')).toEqual([['uuid', ['p1', 'p2']]]);
    });

    it('deve usar "Nome não informado" quando o paciente não tem usuário', async () => {
      const { service } = makeSupabase({
        consulta: [{ data: [consulta({ uuid_paciente: 'fantasma' })] }],
        usuario: [{ data: [] }],
      });

      const [resultado] = await service.listarConsultasDeHoje('nutri-1');

      expect(resultado.nome_paciente).toBe('Nome não informado');
    });

    it('deve lançar InternalServerErrorException se falhar a busca das consultas', async () => {
      const { service } = makeSupabase({ consulta: [{ error: erro() }] });

      await expect(service.listarConsultasDeHoje('nutri-1')).rejects.toThrow(
        'Erro ao buscar consultas de hoje: boom',
      );
    });

    it('deve lançar InternalServerErrorException se falhar a busca dos nomes', async () => {
      const { service } = makeSupabase({
        consulta: [{ data: [consulta()] }],
        usuario: [{ error: erro('sem permissão') }],
      });

      const promise = service.listarConsultasDeHoje('nutri-1');

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);
      await expect(promise).rejects.toThrow(
        'Erro ao buscar nomes dos pacientes: sem permissão',
      );
    });
  });

  describe('findPacientesDoMedico', () => {
    it('deve filtrar pelo nutricionista e ignorar consultas sem paciente', async () => {
      const { service, calls } = makeSupabase({ consulta: [{ data: [] }] });

      await service.findPacientesDoMedico('nutri-1');

      expect(argsOf(calls[0], 'eq')).toEqual([['uuid_nutricionista', 'nutri-1']]);
      expect(argsOf(calls[0], 'not')).toEqual([['uuid_paciente', 'is', null]]);
    });

    it('deve retornar os uuids dos pacientes sem duplicatas', async () => {
      const { service } = makeSupabase({
        consulta: [
          {
            data: [
              { uuid_paciente: 'p1' },
              { uuid_paciente: 'p1' },
              { uuid_paciente: 'p2' },
            ],
          },
        ],
      });

      await expect(service.findPacientesDoMedico('nutri-1')).resolves.toEqual([
        'p1',
        'p2',
      ]);
    });

    it('deve retornar [] quando data é null', async () => {
      const { service } = makeSupabase({ consulta: [{ data: null }] });

      await expect(service.findPacientesDoMedico('nutri-1')).resolves.toEqual([]);
    });

    it('deve lançar InternalServerErrorException em caso de erro', async () => {
      const { service } = makeSupabase({ consulta: [{ error: erro() }] });

      await expect(service.findPacientesDoMedico('nutri-1')).rejects.toThrow(
        'Erro ao buscar pacientes do nutricionista: boom',
      );
    });
  });

  describe('findProximaConsulta', () => {
    const proxima = {
      id_consulta: 1,
      data_consulta: '2026-12-10',
      horario_inicio: '14:30:00',
      uuid_nutricionista: 'nutri-1',
    };

    const cenarioCompleto = () =>
      makeSupabase({
        consulta: [{ data: [proxima] }],
        usuario: [{ data: { nome: 'Dra. Ana', foto: 'foto.png' } }],
        nutricionista: [{ data: { crn: 'CRN-3 12345' } }],
      });

    it('deve buscar consultas do paciente a partir de hoje, da mais próxima para a mais distante', async () => {
      vitest.useFakeTimers().setSystemTime(new Date('2026-11-26T15:00:00.000Z'));
      const { service, calls } = cenarioCompleto();

      await service.findProximaConsulta('paciente-1');

      expect(argsOf(calls[0], 'eq')).toEqual([['uuid_paciente', 'paciente-1']]);
      expect(argsOf(calls[0], 'gte')).toEqual([['data_consulta', '2026-11-26']]);
      expect(argsOf(calls[0], 'order')).toEqual([
        ['data_consulta', { ascending: true }],
        ['horario_inicio', { ascending: true }],
      ]);
      expect(argsOf(calls[0], 'limit')).toEqual([[1]]);
    });

    it('deve retornar os dados formatados para a tela', async () => {
      const { service } = cenarioCompleto();

      await expect(service.findProximaConsulta('paciente-1')).resolves.toEqual({
        nomeNutri: 'Dra. Ana',
        crn: 'CRN-3 12345',
        iconeNutri: 'foto.png',
        horario: '14:30',
        dia: '10',
        mes: 'Dez.',
        ano: '2026',
      });
    });

    it('deve buscar nome/foto e CRN do nutricionista da consulta', async () => {
      const { service, calls } = cenarioCompleto();

      await service.findProximaConsulta('paciente-1');

      const usuario = calls.find((c) => c.table === 'usuario')!;
      const nutri = calls.find((c) => c.table === 'nutricionista')!;
      expect(argsOf(usuario, 'eq')).toEqual([['uuid', 'nutri-1']]);
      expect(argsOf(nutri, 'eq')).toEqual([['uuid', 'nutri-1']]);
    });

    it.each([
      { data: '2026-01-05', mes: 'Jan.' },
      { data: '2026-06-05', mes: 'Jun.' },
      { data: '2026-12-05', mes: 'Dez.' },
    ])('deve abreviar o mês de $data como $mes', async ({ data, mes }) => {
      const { service } = makeSupabase({
        consulta: [{ data: [{ ...proxima, data_consulta: data }] }],
        usuario: [{ data: { nome: 'x', foto: 'y' } }],
        nutricionista: [{ data: { crn: 'z' } }],
      });


      const result = await service.findProximaConsulta('paciente-1');

      expect(result?.mes).toBe(mes);
    });

    it('deve retornar null (sem consultar o nutricionista) quando não há consulta futura', async () => {
      const { service, from } = makeSupabase({ consulta: [{ data: [] }] });

      await expect(service.findProximaConsulta('paciente-1')).resolves.toBeNull();
      expect(from).toHaveBeenCalledTimes(1);
    });

    it('deve usar valores padrão quando o nutricionista não tem usuário/CRN', async () => {
      const { service } = makeSupabase({
        consulta: [{ data: [proxima] }],
        usuario: [{ data: null }],
        nutricionista: [{ data: null }],
      });

      const result = await service.findProximaConsulta('paciente-1');

      expect(result).toMatchObject({
        nomeNutri: 'Nutricionista',
        crn: '',
        iconeNutri: '',
      });
    });

    it('deve lançar InternalServerErrorException se falhar a busca da consulta', async () => {
      const { service } = makeSupabase({ consulta: [{ error: erro() }] });

      await expect(service.findProximaConsulta('paciente-1')).rejects.toThrow(
        'Erro ao buscar próxima consulta: boom',
      );
    });

    it('deve lançar InternalServerErrorException se falhar a busca do usuário', async () => {
      const { service } = makeSupabase({
        consulta: [{ data: [proxima] }],
        usuario: [{ error: erro() }],
      });

      await expect(service.findProximaConsulta('paciente-1')).rejects.toThrow(
        'Erro ao buscar nutricionista: boom',
      );
    });

    it('deve lançar InternalServerErrorException se falhar a busca do CRN', async () => {
      const { service } = makeSupabase({
        consulta: [{ data: [proxima] }],
        usuario: [{ data: { nome: 'x', foto: 'y' } }],
        nutricionista: [{ error: erro() }],
      });

      await expect(service.findProximaConsulta('paciente-1')).rejects.toThrow(
        'Erro ao buscar CRN: boom',
      );
    });
  });

  describe('update', () => {
    it('deve atualizar pelo id e retornar a consulta atualizada', async () => {
      const atualizada = consulta({ local: 'Sala 2' });
      const { service, calls } = makeSupabase({
        consulta: [
          { data: consulta() },
          { data: [] },
          { data: atualizada },
        ],
      });

      const result = await service.update('1', { local: 'Sala 2' } as any);

      expect(argsOf(calls[2], 'update')).toEqual([[{ local: 'Sala 2' }]]);
      expect(argsOf(calls[2], 'eq')).toEqual([['id_consulta', '1']]);
      expect(result).toEqual(atualizada);
    });

    it('não deve permitir alterar o id_consulta via DTO', async () => {
      const { service, calls } = makeSupabase({
        consulta: [
          { data: consulta() },
          { data: [] },
          { data: consulta() },
        ],
      });

      await service.update('1', { id_consulta: 999, local: 'Sala 2' } as any);

      const payload = argsOf(calls[2], 'update')[0][0];
      expect(payload).not.toHaveProperty('id_consulta');
      expect(payload).toEqual({ local: 'Sala 2' });
    });

    it('deve lançar NotFoundException quando nenhuma linha é atualizada', async () => {
      const { service } = makeSupabase({ consulta: [{ data: null }] });

      const promise = service.update('999', { local: 'x' } as any);

      await expect(promise).rejects.toBeInstanceOf(NotFoundException);
      await expect(promise).rejects.toThrow(
        'Consulta com o ID 999 não foi encontrada.',
      );
    });

    it('deve lançar BadRequestException em caso de erro do banco', async () => {
      const { service } = makeSupabase({
        consulta: [
          { data: consulta() },
          { data: [] },
          { error: erro('constraint') },
        ],
      });

      const promise = service.update('1', {} as any);

      await expect(promise).rejects.toBeInstanceOf(BadRequestException);
      await expect(promise).rejects.toThrow('Erro ao atualizar consulta: constraint');
    });
  });

  describe('remove', () => {
    it('deve excluir pelo id_consulta', async () => {
      const { service, calls } = makeSupabase({
        consulta: [{ data: [{ id_consulta: 1 }] }],
      });

      await expect(service.remove('1')).resolves.toBeUndefined();

      expect(argsOf(calls[0], 'delete')).toHaveLength(1);
      expect(argsOf(calls[0], 'eq')).toEqual([['id_consulta', '1']]);
    });

    it.each([
      { descricao: 'lista vazia', data: [] as any },
      { descricao: 'null', data: null as any },
    ])(
      'deve lançar NotFoundException quando nada foi excluído ($descricao)',
      async ({ data }) => {
        const { service } = makeSupabase({ consulta: [{ data }] });

        const promise = service.remove('999');

        await expect(promise).rejects.toBeInstanceOf(NotFoundException);
        await expect(promise).rejects.toThrow(
          'Consulta com o ID 999 não foi encontrada.',
        );
      },
    );

    it('deve lançar BadRequestException em caso de erro do banco', async () => {
      const { service } = makeSupabase({ consulta: [{ error: erro('fk') }] });

      const promise = service.remove('1');

      await expect(promise).rejects.toBeInstanceOf(BadRequestException);
      await expect(promise).rejects.toThrow('Erro ao excluir consulta: fk');
    });
  });

  // O fake só prova o que o service PEDE; estes casos precisam do banco de teste.
  describe('integração com Supabase (pendente)', () => {
    it.todo('create → findOne retorna a consulta com id gerado pelo banco');
    it.todo('update/remove de id inexistente → 404 (e não 500) com id numérico e com id inválido');
    it.todo('findProximaConsulta retorna a mais próxima quando há várias (ordem real)');
    it.todo('listarConsultasDeHoje retorna só as de hoje, ordenadas por horário');
    it.todo('RLS: paciente A não lê, altera nem exclui consulta do paciente B');
    it.todo('RLS: nutricionista só vê e altera suas próprias consultas');
    it.todo('RLS: findAll não vaza consultas de outros usuários');
    it.todo('constraints: horario_fim <= horario_inicio é rejeitado');
    it.todo('constraints: conflito de horário do mesmo nutricionista é rejeitado');
  });

  // Regras da sua lista que o service ainda não implementa
  describe('regras de data e horário (pendentes)', () => {
    it.todo('deve rejeitar consulta com data no passado');
    it.todo('deve rejeitar data/horário inválidos');
    it.todo('deve rejeitar horario_fim anterior ao horario_inicio');
    it.todo('deve rejeitar conflito de horário (mesmo nutricionista ou mesmo paciente)');
  });
});    