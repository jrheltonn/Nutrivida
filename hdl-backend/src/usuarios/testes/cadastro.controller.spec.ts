import { CadastroController } from '../cadastro.controller.js';
import { AuthGuard } from '../../auth/auth.guard.js';
import { RolesGuard } from '../../auth/roles.guard.js';
import { Roles } from '../../auth/decorators/roles.decorator.js';
import { IsPublic } from '../../auth/decorators/public.decorator.js';

const GUARDS_METADATA = '__guards__'; // chave usada pelo @UseGuards do Nest

const NUTRI_ID = 'nutri-uuid-1';
const PACIENTE_ID = 'paciente-uuid-1';

const authServiceMock = {
  signupNutri: vi.fn(),
};

const crudUsuarioMock = {
  listarMeusPacientes: vi.fn(),
  buscarMetasPaciente: vi.fn(),
  listarMedicoesPaciente: vi.fn(),
};

const vinculoServiceMock = {
  garantirNutricionistaDoPaciente: vi.fn(),
};

const makeNutriDto = () =>
  ({
    nome: 'godofredo',
    email: 'godofredo@godofredo.com',
    senha: 'senha123',
    crn: 'CRN-1 1234',
  }) as any;

const reqDe = (id: string) => ({ user: { id } }) as any;

/** Metadados que um decorator grava, descobertos aplicando-o a um método descartável. */
function metadadosDoDecorator(decorator: unknown): Map<unknown, unknown> {
  class Descartavel {
    metodo() {}
  }
  const descriptor = Object.getOwnPropertyDescriptor(Descartavel.prototype, 'metodo')!;
  (decorator as MethodDecorator)(Descartavel.prototype, 'metodo', descriptor);

  const resultado = new Map<unknown, unknown>();
  for (const chave of Reflect.getMetadataKeys(descriptor.value)) {
    resultado.set(chave, Reflect.getMetadata(chave, descriptor.value));
  }
  return resultado;
}

/** O método do controller tem exatamente os metadados que o decorator gravaria? */
function temDecorator(metodo: keyof CadastroController, decorator: unknown) {
  const esperados = metadadosDoDecorator(decorator);
  const fn = CadastroController.prototype[metodo];

  expect(esperados.size).toBeGreaterThan(0);
  for (const [chave, valor] of esperados) {
    expect(Reflect.getMetadata(chave, fn)).toEqual(valor);
  }
}

describe('CadastroController', () => {
  let controller: CadastroController;

  beforeEach(() => {
    vi.resetAllMocks();
    controller = new CadastroController(
      authServiceMock as any,
      crudUsuarioMock as any,
      vinculoServiceMock as any,
    );
  });

  // ───────────────────────── cadastroNutricionista ─────────────────────────
  describe('cadastroNutricionista', () => {
    it('deve delegar o DTO para authService.signupNutri', async () => {
      authServiceMock.signupNutri.mockResolvedValue({});
      const dto = makeNutriDto();

      await controller.cadastroNutricionista(dto);

      expect(authServiceMock.signupNutri).toHaveBeenCalledTimes(1);
      expect(authServiceMock.signupNutri).toHaveBeenCalledWith(dto);
    });

    it('deve retornar a mensagem de sucesso e o resultado do service em "base"', async () => {
      const base = {
        nome: 'godofredo',
        email: 'godofredo@godofredo.com',
        message: 'Cadastro realizado com sucesso',
      };
      authServiceMock.signupNutri.mockResolvedValue(base);

      const result = await controller.cadastroNutricionista(makeNutriDto());

      expect(result).toEqual({
        message: 'Cadastro de nutricionista efetuado com sucesso!',
        base,
      });
    });

    it('deve propagar o erro do service (usuário ou CRN já cadastrado)', async () => {
      const erro = new Error('Usuário já cadastrado');
      authServiceMock.signupNutri.mockRejectedValue(erro);

      await expect(controller.cadastroNutricionista(makeNutriDto())).rejects.toBe(erro);
    });

    it('não deve devolver senha nem hash na resposta', async () => {
      authServiceMock.signupNutri.mockResolvedValue({
        nome: 'godofredo',
        email: 'godofredo@godofredo.com',
        message: 'ok',
      });

      const result = await controller.cadastroNutricionista(makeNutriDto());

      expect(JSON.stringify(result)).not.toContain('senha');
    });
  });

  // ───────────────────────── meusPacientes ─────────────────────────
  describe('meusPacientes', () => {
    it('deve listar os pacientes usando o id do usuário autenticado', async () => {
      const lista = [{ uuid: 'p1' }, { uuid: 'p2' }];
      crudUsuarioMock.listarMeusPacientes.mockResolvedValue(lista);

      const result = await controller.meusPacientes(reqDe(NUTRI_ID));

      expect(crudUsuarioMock.listarMeusPacientes).toHaveBeenCalledWith(NUTRI_ID);
      expect(result).toBe(lista);
    });

    it('deve retornar lista vazia quando o nutricionista não tem pacientes', async () => {
      crudUsuarioMock.listarMeusPacientes.mockResolvedValue([]);

      await expect(controller.meusPacientes(reqDe(NUTRI_ID))).resolves.toEqual([]);
    });

    it('deve propagar erros do CRUD', async () => {
      const erro = new Error('falha no banco');
      crudUsuarioMock.listarMeusPacientes.mockRejectedValue(erro);

      await expect(controller.meusPacientes(reqDe(NUTRI_ID))).rejects.toBe(erro);
    });
  });

  // ───────────────────────── minhasMetas ─────────────────────────
  describe('minhasMetas', () => {
    it('deve buscar as metas usando o id do usuário autenticado', async () => {
      const metas = { peso_alvo: 70 };
      crudUsuarioMock.buscarMetasPaciente.mockResolvedValue(metas);

      const result = await controller.minhasMetas(reqDe(PACIENTE_ID));

      expect(crudUsuarioMock.buscarMetasPaciente).toHaveBeenCalledWith(PACIENTE_ID);
      expect(result).toBe(metas);
    });

    it('deve propagar erros do CRUD', async () => {
      const erro = new Error('falha no banco');
      crudUsuarioMock.buscarMetasPaciente.mockRejectedValue(erro);

      await expect(controller.minhasMetas(reqDe(PACIENTE_ID))).rejects.toBe(erro);
    });
  });

  // ───────────────────────── minhasMedicoes ─────────────────────────
  describe('minhasMedicoes', () => {
    it('deve listar as medições usando o id do usuário autenticado', async () => {
      const medicoes = [{ peso: 80 }];
      crudUsuarioMock.listarMedicoesPaciente.mockResolvedValue(medicoes);

      const result = await controller.minhasMedicoes(reqDe(PACIENTE_ID));

      expect(crudUsuarioMock.listarMedicoesPaciente).toHaveBeenCalledWith(PACIENTE_ID);
      expect(result).toBe(medicoes);
    });

    it('deve propagar erros do CRUD', async () => {
      const erro = new Error('falha no banco');
      crudUsuarioMock.listarMedicoesPaciente.mockRejectedValue(erro);

      await expect(controller.minhasMedicoes(reqDe(PACIENTE_ID))).rejects.toBe(erro);
    });
  });

  // ───────────────────────── isolamento entre usuários ─────────────────────────
  describe('isolamento: sempre usa o id do token, nunca um id vindo de fora', () => {
    it('dois pacientes diferentes consultam apenas os próprios dados', async () => {
      crudUsuarioMock.buscarMetasPaciente.mockResolvedValue({});

      await controller.minhasMetas(reqDe('paciente-A'));
      await controller.minhasMetas(reqDe('paciente-B'));

      expect(crudUsuarioMock.buscarMetasPaciente).toHaveBeenNthCalledWith(1, 'paciente-A');
      expect(crudUsuarioMock.buscarMetasPaciente).toHaveBeenNthCalledWith(2, 'paciente-B');
    });
  });

  // ───────────────────────── rotas públicas e protegidas ─────────────────────────
  describe('rotas públicas e protegidas (metadados)', () => {
    it('POST cadastro/nutricionista deve ser pública (@IsPublic)', () => {
      temDecorator('cadastroNutricionista', IsPublic());
    });

    it('POST cadastro/nutricionista não deve exigir guards nem roles', () => {
      const fn = CadastroController.prototype.cadastroNutricionista;

      expect(Reflect.getMetadata(GUARDS_METADATA, fn)).toBeUndefined();
    });

    it.each(['meusPacientes', 'minhasMetas', 'minhasMedicoes'] as const)(
      '%s deve usar AuthGuard e RolesGuard, nessa ordem',
      (metodo) => {
        const guards = Reflect.getMetadata(GUARDS_METADATA, CadastroController.prototype[metodo]);

        expect(guards).toEqual([AuthGuard, RolesGuard]);
      },
    );

    it.each(['meusPacientes', 'minhasMetas', 'minhasMedicoes'] as const)(
      '%s não deve ser pública',
      (metodo) => {
        const publica = metadadosDoDecorator(IsPublic());

        for (const chave of publica.keys()) {
          expect(Reflect.getMetadata(chave, CadastroController.prototype[metodo])).toBeUndefined();
        }
      },
    );

    it('GET meus-pacientes deve exigir a role "nutricionista"', () => {
      temDecorator('meusPacientes', Roles('nutricionista'));
    });

    it('GET me/metas deve exigir a role "paciente"', () => {
      temDecorator('minhasMetas', Roles('paciente'));
    });

    it('GET me/medicoes deve exigir a role "paciente"', () => {
      temDecorator('minhasMedicoes', Roles('paciente'));
    });

    it('nutricionista e paciente não compartilham rotas (acesso cruzado bloqueado por role)', () => {
      const rolesDe = (m: keyof CadastroController) =>
        JSON.stringify([...metadadosDoDecorator(Roles('nutricionista')).keys()].map((k) =>
          Reflect.getMetadata(k, CadastroController.prototype[m]),
        ));

      expect(rolesDe('meusPacientes')).not.toBe(rolesDe('minhasMetas'));
      expect(rolesDe('minhasMetas')).toBe(rolesDe('minhasMedicoes'));
    });
  });

  // ───────────────────────── pendentes ─────────────────────────
  describe('pendentes (precisam de e2e / banco de teste)', () => {
    it.todo('POST cadastro/nutricionista com dados inválidos (email, CRN, senha curta) → 400 via ValidationPipe');
    it.todo('POST cadastro/nutricionista com usuário/CRN duplicado → resposta de erro padronizada');
    it.todo('GET meus-pacientes sem token → 401');
    it.todo('GET meus-pacientes com token de paciente → 403');
    it.todo('GET me/metas e me/medicoes com token de nutricionista → 403');
    it.todo('GET meus-pacientes devolve só pacientes do nutricionista autenticado (RLS no banco de teste)');
    it.todo('cadastro de paciente: a rota não está neste controller; defina onde ela vive e teste lá');
  });
});