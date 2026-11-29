import { Test } from '@nestjs/testing';
import { describe, expect, it, beforeEach, vi } from 'vitest';
import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { ConsultaController } from './consulta.controller.js';
import { ConsultaService } from './consulta.service.js';
import { VinculoService } from '../auth/vinculo.service.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';

const UUID_PACIENTE = '11111111-1111-1111-1111-111111111111';
const UUID_NUTRI = '22222222-2222-2222-2222-222222222222';
const UUID_OUTRO = '33333333-3333-3333-3333-333333333333';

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

const consultaServiceMock = {
  findProximaConsulta: vi.fn(),
  create: vi.fn(),
  findAll: vi.fn(),
  listarConsultasDeHoje: vi.fn(),
  findByNutricionistaNoDia: vi.fn(),
  findPacientesDoMedico: vi.fn(),
  findOne: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
};

const vinculoServiceMock = {
  nutricionistaAtendePaciente: vi.fn(),
};

describe('ConsultaController', () => {
  let controller: ConsultaController;

  const userPaciente = { id: UUID_PACIENTE, roles: ['paciente'] };
  const userNutri = { id: UUID_NUTRI, roles: ['nutricionista'] };
  const userIntruso = { id: UUID_OUTRO, roles: ['paciente'] };

  beforeEach(async () => {
    vi.resetAllMocks();

    const module = await Test.createTestingModule({
      controllers: [ConsultaController],
      providers: [
        { provide: ConsultaService, useValue: consultaServiceMock },
        { provide: VinculoService, useValue: vinculoServiceMock },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<ConsultaController>(ConsultaController);
  });

  it('consegue criar uma instancia de consulta controller', () => {
    expect(controller).toBeDefined();
  });

  describe('proximaConsulta (GET consulta/proxima)', () => {
    it('deve buscar a proxima consulta usando o id do usuario logado', async () => {
      const proxima = { nomeNutri: 'Dra. Ana', horario: '14:00' };
      consultaServiceMock.findProximaConsulta.mockResolvedValue(proxima);

      const result = await controller.proximaConsulta({ user: userPaciente });

      expect(consultaServiceMock.findProximaConsulta).toHaveBeenCalledWith(
        UUID_PACIENTE,
      );
      expect(result).toEqual(proxima);
    });
  });

  describe('minhasConsultasDeHoje (GET consulta/minhas/hoje)', () => {
    it('deve listar as consultas de hoje do nutricionista autenticado', async () => {
      const hoje = [{ id_consulta: 1, nome_paciente: 'Godofredo' }];
      consultaServiceMock.listarConsultasDeHoje.mockResolvedValue(hoje);

      const result = await controller.minhasConsultasDeHoje({ user: userNutri });

      expect(consultaServiceMock.listarConsultasDeHoje).toHaveBeenCalledWith(
        UUID_NUTRI,
      );
      expect(result).toEqual(hoje);
    });
  });

  describe('findAll (GET consulta)', () => {
    it('deve retornar apenas as consultas em que o usuario participa', async () => {
      const lista = [
        { id_consulta: 1, uuid_paciente: UUID_PACIENTE, uuid_nutricionista: UUID_NUTRI },
        { id_consulta: 2, uuid_paciente: UUID_OUTRO, uuid_nutricionista: UUID_OUTRO },
      ];
      consultaServiceMock.findAll.mockResolvedValue(lista);

      const result = await controller.findAll({ user: userPaciente });

      expect(result).toEqual([lista[0]]);
    });
  });

  describe('create (POST consulta)', () => {
    const dto = {
      uuid_paciente: UUID_PACIENTE,
      uuid_nutricionista: UUID_NUTRI,
      data_consulta: '2026-12-01T14:00:00Z',
    };
    const consulta = { id_consulta: 1, ...dto };

    it('cria consulta quando ha vinculo e bloqueia sem vinculo', async () => {
      vinculoServiceMock.nutricionistaAtendePaciente.mockResolvedValueOnce(true);
      consultaServiceMock.create.mockResolvedValue(consulta);

      expect(await controller.create(dto as any, { user: userNutri })).toEqual(consulta);

      vinculoServiceMock.nutricionistaAtendePaciente.mockResolvedValueOnce(false);
      await expect(controller.create(dto as any, { user: userNutri })).rejects.toThrow(ForbiddenException);
    });
  });

  describe('update (PATCH consulta/:id)', () => {
    const consulta = {
      id_consulta: 1,
      uuid_paciente: UUID_PACIENTE,
      uuid_nutricionista: UUID_NUTRI,
    };

    it('permite participante e bloqueia intruso no update', async () => {
      consultaServiceMock.findOne.mockResolvedValue(consulta);
      consultaServiceMock.update.mockResolvedValue(consulta);

      expect(await controller.update('1', {} as any, { user: userNutri })).toEqual(consulta);
      await expect(controller.update('1', {} as any, { user: userIntruso })).rejects.toThrow(ForbiddenException);
    });
  });

  describe('remove (DELETE consulta/:id)', () => {
    const consulta = {
      id_consulta: 1,
      uuid_paciente: UUID_PACIENTE,
      uuid_nutricionista: UUID_NUTRI,
    };

    it('permite participante e bloqueia intruso no delete', async () => {
      consultaServiceMock.findOne.mockResolvedValue(consulta);
      consultaServiceMock.remove.mockResolvedValue({ deleted: true });

      expect(await controller.remove('1', { user: userNutri })).toEqual({ deleted: true });
      await expect(controller.remove('1', { user: userIntruso })).rejects.toThrow(ForbiddenException);
    });
  });

  describe('validação da data da consulta', () => {
    it('rejeita criar consulta em uma data passada', async () => {
      await expect(
        controller.create(
          Object.assign(new CreateConsultaDto(), {
            data_consulta: obterOntemEmBrasilia(),
            uuid_nutricionista: UUID_NUTRI,
            uuid_paciente: UUID_PACIENTE,
          }),
          { user: userNutri },
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('rejeita alterar a consulta para uma data passada', async () => {
      consultaServiceMock.findOne.mockResolvedValue({
        id_consulta: 1,
        uuid_paciente: UUID_PACIENTE,
        uuid_nutricionista: UUID_NUTRI,
        data_consulta: '2000-01-01',
      });

      await expect(
        controller.update(
          '1',
          Object.assign(new UpdateConsultaDto(), {
            data_consulta: obterOntemEmBrasilia(),
          }),
          { user: userNutri },
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(consultaServiceMock.update).not.toHaveBeenCalled();
    });

    it('permite editar a consulta mantendo sua data passada original', async () => {
      consultaServiceMock.findOne.mockResolvedValue({
        id_consulta: 1,
        uuid_paciente: UUID_PACIENTE,
        uuid_nutricionista: UUID_NUTRI,
        data_consulta: '2000-01-01',
      });

      await controller.update(
        '1',
        Object.assign(new UpdateConsultaDto(), {
          data_consulta: '2000-01-01',
          horario_inicio: '10:00',
        }),
        { user: userNutri },
      );

      expect(consultaServiceMock.update).toHaveBeenCalledOnce();
    });
  });

});
