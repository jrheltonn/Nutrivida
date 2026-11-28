import { AlimentoService } from './alimento.service.js';

describe('AlimentoService', () => {
  it('busca uma página ordenada de 30 alimentos a partir do offset informado', async () => {
    const data = [
      {
        id_alimento: 31,
        descricao: 'Alimento',
        energia_kcal: 100,
        proteina_g: 10,
        lipidios_g: 5,
        carboidratos_g: 20,
      },
    ];
    const range = vitest.fn().mockResolvedValue({ data, error: null });
    const order = vitest.fn().mockReturnValue({ range });
    const select = vitest.fn().mockReturnValue({ order });
    const from = vitest.fn().mockReturnValue({ select });
    const service = new AlimentoService({
      getClient: () => ({ from }),
    } as never);

    await expect(service.findPage(30)).resolves.toEqual(data);
    expect(from).toHaveBeenCalledWith('alimento');
    expect(order).toHaveBeenCalledWith('id_alimento', { ascending: true });
    expect(range).toHaveBeenCalledWith(30, 59);
  });
});
