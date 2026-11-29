import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { GastoEnergeticoDto } from '../src/gasto-energetico/dto/gasto-energetico.dto.js';
import { GastoEnergeticoUpdateDto } from '../src/gasto-energetico/dto/gasto-energetico-update.dto.js';

function entrada() {
  return {
    peso_kg: 70,
    altura_cm: 175,
    idade_anos: 30,
    sexo_calculo: 'M',
    metodo: 'MifflinStJeor',
    nivel_atividade: 'Moderado',
  };
}

describe.each([
  ['GastoEnergeticoDto', GastoEnergeticoDto],
  ['GastoEnergeticoUpdateDto', GastoEnergeticoUpdateDto],
] as const)('%s — contrato atual de entrada', (_nome, ClasseDto) => {
  it('aceita os dados de entrada sem UUID ou resultados calculados', async () => {
    const dto = plainToInstance(ClasseDto, entrada());
    expect(await validate(dto)).toEqual([]);
  });
  it.each(['Sedentário', 'Leve', 'Moderado', 'Intenso', 'Muito intenso'])(
    'aceita o nível %s',
    async (nivel) => {
      const dto = plainToInstance(ClasseDto, {
        ...entrada(),
        nivel_atividade: nivel,
      });
      expect(await validate(dto)).toEqual([]);
    },
  );
  it.each([
    ['metodo', 'Inexistente'],
    ['sexo_calculo', 'X'],
    ['nivel_atividade', 'Inexistente'],
    ['nivel_atividade', undefined],
    ['peso_kg', '70'],
    ['altura_cm', '175'],
    ['idade_anos', 30.5],
    ['observacoes', 123],
  ] as const)('rejeita %s inválido: %s', async (campo, valor) => {
    const dto = plainToInstance(ClasseDto, { ...entrada(), [campo]: valor });
    const erros = await validate(dto);
    expect(erros.map((erro) => erro.property)).toContain(campo);
  });
  it('aceita observações textuais opcionais', async () => {
    const dto = plainToInstance(ClasseDto, {
      ...entrada(),
      observacoes: 'Observação de teste',
    });
    expect(await validate(dto)).toEqual([]);
  });
});
