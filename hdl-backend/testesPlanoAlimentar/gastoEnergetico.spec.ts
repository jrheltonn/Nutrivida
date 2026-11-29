import 'reflect-metadata';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BadRequestException } from '@nestjs/common';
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
type RespostaBanco = { data?: unknown; error?: unknown };
type ResultadoCalculo = ReturnType<GastoEnergeticoService['calcular']>;

function prepararService(respostas: RespostaBanco[] = []) {
  function criarQuery(resposta: RespostaBanco) {
    const resultado = { data: null, error: null, ...resposta };
    return {
      select: vi.fn().mockReturnThis(),
      insert: vi.fn().mockReturnThis(),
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
    if (resposta === undefined)
      throw new Error(`Falta resposta simulada para ${tabela}`);
    const query = criarQuery(resposta);
    consultas.push(query);
    return query;
  });
  const getClient = vi.fn(() => ({ from }));
  const service = new GastoEnergeticoService({
    getClient,
  } as unknown as SupabaseService);
  return { service, from, consultas, getClient };
}

// Entradas: identificador do paciente e resultados calculados não pertencem ao DTO.
function criarDto(): GastoEnergeticoDto {
  return {
    peso_kg: 70,
    altura_cm: 175,
    idade_anos: 30,
    sexo_calculo: 'M',
    metodo: 'MifflinStJeor',
    nivel_atividade: 'Moderado',
    observacoes: 'Dados fictícios de teste',
  };
}

function criarRegistro(): ResultadoCalculo {
  return {
    ...criarDto(),
    uuid_paciente: PACIENTE_ID,
    data_calculo: DATA_TESTE,
    tmb_kcal: 1648.75,
    fator_atividade: 1.55,
    get_kcal: 2555.56,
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
  it.each([
    ['M', 1695.667],
    ['F', 1507.133],
  ] as const)('HarrisBenedict calcula a TMB para sexo %s', (sexo, esperado) => {
    expect(
      new HarrisBenedict().calcular({ peso: 70, altura: 175, idade: 30, sexo }),
    ).toBeCloseTo(esperado, 6);
  });
  it.each([
    ['M', 1648.75],
    ['F', 1482.75],
  ] as const)('MifflinStJeor calcula a TMB para sexo %s', (sexo, esperado) => {
    expect(
      new MifflinStJeor().calcular({ peso: 70, altura: 175, idade: 30, sexo }),
    ).toBeCloseTo(esperado, 6);
  });
});

describe('GastoEnergeticoService.buscarUltimo', () => {
  it('solicita somente o registro mais recente do paciente correto', async () => {
    const registro = criarRegistro();
    const { service, from, consultas } = prepararService([{ data: registro }]);
    await expect(service.buscarUltimo(PACIENTE_ID)).resolves.toEqual(registro);
    expect(from).toHaveBeenCalledWith('calculo_gasto_energetico');
    expect(consultas[0].select).toHaveBeenCalledWith('*');
    expect(consultas[0].eq).toHaveBeenCalledWith('uuid_paciente', PACIENTE_ID);
    expect(consultas[0].order).toHaveBeenCalledWith('data_calculo', {
      ascending: false,
    });
    expect(consultas[0].limit).toHaveBeenCalledWith(1);
  });
  it('retorna null quando o paciente ainda não possui cálculo', async () => {
    const { service } = prepararService([{ data: null }]);
    await expect(service.buscarUltimo(PACIENTE_ID)).resolves.toBeNull();
  });
  it('propaga erro da consulta', async () => {
    const erro = new Error('Falha na busca');
    const { service } = prepararService([{ error: erro }]);
    await expect(service.buscarUltimo(PACIENTE_ID)).rejects.toBe(erro);
  });
});

describe('GastoEnergeticoService.calcular', () => {
  it.each([
    ['HarrisBenedict', 'M', 1695.67, 2628.28],
    ['HarrisBenedict', 'F', 1507.13, 2336.06],
    ['MifflinStJeor', 'M', 1648.75, 2555.56],
    ['MifflinStJeor', 'F', 1482.75, 2298.26],
  ] as const)(
    'seleciona %s para sexo %s e arredonda a saída',
    (metodo, sexo, tmb, get) => {
      const { service, getClient } = prepararService();
      const dto = { ...criarDto(), metodo, sexo_calculo: sexo };
      const resultado = service.calcular(PACIENTE_ID, dto);
      expect(resultado).toMatchObject({
        uuid_paciente: PACIENTE_ID,
        metodo,
        sexo_calculo: sexo,
        data_calculo: DATA_TESTE,
        nivel_atividade: 'Moderado',
        fator_atividade: 1.55,
      });
      expect(resultado.tmb_kcal).toBe(tmb);
      expect(resultado.get_kcal).toBe(get);
      expect(getClient).not.toHaveBeenCalled();
    },
  );

  it.each([
    ['Sedentário', 1.2, 1978.5],
    ['Leve', 1.375, 2267.03],
    ['Moderado', 1.55, 2555.56],
    ['Intenso', 1.725, 2844.09],
    ['Muito intenso', 1.9, 3132.63],
  ] as const)('determina o fator pelo nível %s', (nivel, fator, get) => {
    const { service } = prepararService();
    const resultado = service.calcular(PACIENTE_ID, {
      ...criarDto(),
      nivel_atividade: nivel,
    });
    expect(resultado.nivel_atividade).toBe(nivel);
    expect(resultado.fator_atividade).toBe(fator);
    expect(resultado.get_kcal).toBe(get);
  });

  it('calcula o GET antes de arredondar a TMB', () => {
    const { service } = prepararService();
    const resultado = service.calcular(PACIENTE_ID, {
      ...criarDto(),
      metodo: 'HarrisBenedict',
    });
    // 1695.667 * 1.55 = 2628.28385. Usar 1695.67 primeiro daria 2628.29.
    expect(resultado.tmb_kcal).toBe(1695.67);
    expect(resultado.get_kcal).toBe(2628.28);
  });
  it('recalcula usando o peso recebido', () => {
    const { service } = prepararService();
    const resultado = service.calcular(PACIENTE_ID, {
      ...criarDto(),
      peso_kg: 80,
    });
    expect(resultado.tmb_kcal).toBe(1748.75);
    expect(resultado.get_kcal).toBe(2710.56);
  });
  it('não modifica o DTO e preserva observações', () => {
    const { service } = prepararService();
    const dto = criarDto();
    const anterior = structuredClone(dto);
    const resultado = service.calcular(PACIENTE_ID, dto);
    expect(dto).toEqual(anterior);
    expect(resultado).not.toBe(dto);
    expect(resultado.observacoes).toBe(dto.observacoes);
  });
  it('usa o paciente do argumento, mesmo se houver um campo extra na entrada', () => {
    const { service } = prepararService();
    const dto = Object.assign(criarDto(), {
      uuid_paciente: 'paciente-injetado',
      tmb_kcal: 9999,
      get_kcal: 9999,
      fator_atividade: 99,
    });
    const resultado = service.calcular(PACIENTE_ID, dto);
    expect(resultado.uuid_paciente).toBe(PACIENTE_ID);
    expect(resultado.tmb_kcal).toBe(1648.75);
    expect(resultado.get_kcal).toBe(2555.56);
    expect(resultado.fator_atividade).toBe(1.55);
  });
  it('rejeita método desconhecido de forma síncrona', () => {
    const { service } = prepararService();
    expect(() =>
      service.calcular(PACIENTE_ID, { ...criarDto(), metodo: 'Inexistente' }),
    ).toThrow(BadRequestException);
  });
  it.each(['Inexistente', ''])('rejeita nível inválido: %s', (nivel) => {
    const { service } = prepararService();
    expect(() =>
      service.calcular(PACIENTE_ID, { ...criarDto(), nivel_atividade: nivel }),
    ).toThrow('Nível de atividade inválido.');
  });
});

describe('GastoEnergeticoService.salvar', () => {
  it('insere um novo registro recalculado, sem buscar ou atualizar um registro anterior', async () => {
    const registro = { ...criarRegistro(), uuid: 'registro-novo' };
    const { service, from, consultas } = prepararService([{ data: registro }]);
    const dto: GastoEnergeticoUpdateDto = criarDto();
    const anterior = structuredClone(dto);
    await expect(service.salvar(PACIENTE_ID, dto)).resolves.toEqual(registro);
    expect(from).toHaveBeenCalledExactlyOnceWith('calculo_gasto_energetico');
    expect(consultas[0].insert).toHaveBeenCalledExactlyOnceWith(
      criarRegistro(),
    );
    expect(consultas[0].select).toHaveBeenCalledWith();
    expect(consultas[0].single).toHaveBeenCalledOnce();
    expect(consultas[0].eq).not.toHaveBeenCalled();
    expect(dto).toEqual(anterior);
  });
  it('permite gravar o primeiro cálculo sem exigir registro prévio', async () => {
    const { service, from } = prepararService([{ data: criarRegistro() }]);
    await expect(
      service.salvar(PACIENTE_ID, criarDto()),
    ).resolves.toMatchObject({ uuid_paciente: PACIENTE_ID });
    expect(from).toHaveBeenCalledOnce();
  });
  it('propaga erro da inserção', async () => {
    const erro = new Error('Falha ao salvar');
    const { service } = prepararService([{ error: erro }]);
    await expect(service.salvar(PACIENTE_ID, criarDto())).rejects.toBe(erro);
  });
  it.each([
    { ...criarDto(), metodo: 'Inexistente' },
    { ...criarDto(), nivel_atividade: 'Inexistente' },
  ])('não acessa o banco se o cálculo for inválido: %j', async (dto) => {
    const { service, getClient } = prepararService();
    await expect(service.salvar(PACIENTE_ID, dto)).rejects.toThrow(
      BadRequestException,
    );
    expect(getClient).not.toHaveBeenCalled();
  });
});
