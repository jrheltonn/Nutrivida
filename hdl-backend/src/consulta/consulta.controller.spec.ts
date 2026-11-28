import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { VinculoService } from '../auth/vinculo.service.js';
import { ConsultaController } from './consulta.controller.js';
import { ConsultaService } from './consulta.service.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';

function obterOntemEmBrasilia(): string {
  const hoje = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const obter = (tipo: string) =>
    Number(hoje.find((parte) => parte.type === tipo)?.value);
  return new Date(
    Date.UTC(obter('year'), obter('month') - 1, obter('day') - 1),
  )
    .toISOString()
    .slice(0, 10);
}

describe('ConsultaController', () => {
  const consultaService = {
    findOne: vi.fn(),
    update: vi.fn(),
  };
  let controller: ConsultaController;

  beforeEach(async () => {
    vi.clearAllMocks();
    consultaService.findOne.mockResolvedValue({
      id_consulta: 1,
      data_consulta: '2000-01-01',
      uuid_nutricionista: 'nutricionista-1',
    });

    const moduleRef = await Test.createTestingModule({
      controllers: [ConsultaController],
      providers: [
        { provide: ConsultaService, useValue: consultaService },
        { provide: VinculoService, useValue: {} },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = moduleRef.get(ConsultaController);
  });

  it('rejects moving an appointment to a past date', async () => {
    await expect(
      controller.update(
        '1',
        Object.assign(new UpdateConsultaDto(), {
          data_consulta: obterOntemEmBrasilia(),
        }),
        { user: { id: 'nutricionista-1' } },
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(consultaService.update).not.toHaveBeenCalled();
  });

  it('rejects creating an appointment on a past date', async () => {
    await expect(
      controller.create(
        Object.assign(new CreateConsultaDto(), {
          data_consulta: obterOntemEmBrasilia(),
          uuid_nutricionista: 'nutricionista-1',
          uuid_paciente: 'paciente-1',
        }),
        { user: { id: 'nutricionista-1' } },
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('allows saving an appointment without changing its existing past date', async () => {
    await controller.update(
      '1',
      Object.assign(new UpdateConsultaDto(), {
        data_consulta: '2000-01-01',
        horario_inicio: '10:00',
      }),
      { user: { id: 'nutricionista-1' } },
    );

    expect(consultaService.update).toHaveBeenCalledOnce();
  });
});
