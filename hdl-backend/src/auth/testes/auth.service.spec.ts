import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from '.././auth.service.js';
import { jwtConstants } from '.././constants.js';
import { geraSenha } from '../DTOs/cadastroPacienteDTO.js';


const UUID = '9294ef9d-49a8-4b42-ac6b-4e4336c2f704';
const UUID_BANCO = 'uuid-gerado-pelo-banco';
const NUTRI_UUID = 'nutri-uuid-1';
const BCRYPT_REGEX = /^\$2[aby]\$\d{2}\$/;

const crudUsuarioMock = {
  create: vi.fn(),
  read: vi.fn(),
  createNutri: vi.fn(),
  createPaciente: vi.fn(),
  readNutriByCrn: vi.fn(),
  readUsuarioById: vi.fn(),
  deleteUsuario: vi.fn(),
};

const jwtServiceMock = {
  signAsync: vi.fn(),
  verifyAsync: vi.fn(),
};

const usuarioBuilderMock = {
  iniciar: vi.fn(),
  buildNutricionista: vi.fn(),
  buildPaciente: vi.fn(),
  getUsuario: vi.fn(),
};

const makeUsuarioSessao = (comPerfilNutri = false, comPerfilPaciente = false) => ({
  uuid: UUID,
  nome: 'godofredo',
  email: 'godofredo@godofredo.com',
  senha_hash: 'hash-que-deve-ser-removido',
  perfilNutricionista: comPerfilNutri ? { crn: 'CRN-1 1234' } : undefined,
  perfilPaciente: comPerfilPaciente ? { peso: 80 } : undefined,
});

const mockNutri = () => ({
  nome: 'godofredo',
  email: 'godofredo@godofredo.com',
  senha: 'senha123',
  uuid: UUID,
  crn: 'CRN-1 1234',
});

// AJUSTE: campos conforme o seu CadastroPacienteDto (geraSenha usa algum deles)
const mockPaciente = () =>
  ({
    nome: 'maria',
    email: 'maria@paciente.com',
    senha: '',
    uuid: UUID,
    cpf: '12345678901',
    dataNascimento: '1990-05-20',
  }) as any;

const criarService = (jwt: unknown = jwtServiceMock) =>
  new AuthService(jwt as any, crudUsuarioMock as any, usuarioBuilderMock as any);

describe('AuthService', () => {
  let service: AuthService;
  let usuarioSessao: ReturnType<typeof makeUsuarioSessao>;

  beforeEach(() => {
    vi.resetAllMocks();

    crudUsuarioMock.read.mockResolvedValue([]);
    crudUsuarioMock.readNutriByCrn.mockResolvedValue([]);
    crudUsuarioMock.create.mockResolvedValue(UUID_BANCO);
    crudUsuarioMock.createNutri.mockResolvedValue(undefined);
    crudUsuarioMock.createPaciente.mockResolvedValue(undefined);
    crudUsuarioMock.deleteUsuario.mockResolvedValue(undefined);

    usuarioSessao = makeUsuarioSessao();
    usuarioBuilderMock.buildNutricionista.mockResolvedValue(undefined);
    usuarioBuilderMock.buildPaciente.mockResolvedValue(undefined);
    usuarioBuilderMock.getUsuario.mockReturnValue(usuarioSessao);

    service = criarService();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // ───────────────────────── signupNutri ─────────────────────────
  describe('signupNutri', () => {
    it('deve cadastrar um nutricionista, retornando nome, email e uma mensagem', async () => {
      const result = await service.signupNutri(mockNutri());

      expect(result).toEqual({
        nome: 'godofredo',
        email: 'godofredo@godofredo.com',
        message: 'Cadastro realizado com sucesso',
      });
    });

    it('não deve devolver senha nem uuid na resposta', async () => {
      const result = await service.signupNutri(mockNutri());

      expect(result).not.toHaveProperty('senha');
      expect(result).not.toHaveProperty('uuid');
    });

    it('deve encriptar a senha antes de salvar', async () => {
      await service.signupNutri(mockNutri());
      const usuarioSalvo = crudUsuarioMock.create.mock.calls[0][0];

      expect(usuarioSalvo.senha).toMatch(BCRYPT_REGEX);
      expect(await bcrypt.compare('senha123', usuarioSalvo.senha)).toBe(true);
    });

    it('deve criar o usuário e depois o nutricionista com o uuid retornado pelo create', async () => {
      await service.signupNutri(mockNutri());

      expect(crudUsuarioMock.create).toHaveBeenCalledTimes(1);
      expect(crudUsuarioMock.createNutri).toHaveBeenCalledTimes(1);
      expect(crudUsuarioMock.createNutri).toHaveBeenCalledWith(
        expect.objectContaining({ uuid: UUID_BANCO, crn: 'CRN-1 1234' }),
      );
      expect(crudUsuarioMock.create.mock.invocationCallOrder[0]).toBeLessThan(
        crudUsuarioMock.createNutri.mock.invocationCallOrder[0],
      );
    });

    it('deve lançar exceção se o usuário já estiver cadastrado', async () => {
      crudUsuarioMock.read.mockResolvedValue([mockNutri()]);

      await expect(service.signupNutri(mockNutri())).rejects.toThrow(
        new UnauthorizedException('Usuário já cadastrado'),
      );
      expect(crudUsuarioMock.create).not.toHaveBeenCalled();
      expect(crudUsuarioMock.createNutri).not.toHaveBeenCalled();
    });

    it('deve lançar exceção se o CRN já estiver cadastrado', async () => {
      crudUsuarioMock.readNutriByCrn.mockResolvedValue([{ crn: 'CRN-1 1234' }]);

      await expect(service.signupNutri(mockNutri())).rejects.toThrow(
        new UnauthorizedException('CRN já cadastrado'),
      );
      expect(crudUsuarioMock.readNutriByCrn).toHaveBeenCalledWith('CRN-1 1234');
      expect(crudUsuarioMock.create).not.toHaveBeenCalled();
      expect(crudUsuarioMock.createNutri).not.toHaveBeenCalled();
    });

    describe('falha na segunda etapa (sem usuário fantasma)', () => {
      it('FALHA hoje: deve propagar o erro quando createNutri falha', async () => {
        // Hoje createNutri não tem await: o erro vira unhandled rejection e o cadastro "dá certo".
        crudUsuarioMock.createNutri.mockRejectedValue(new Error('falha ao criar nutri'));

        await expect(service.signupNutri(mockNutri())).rejects.toThrow('falha ao criar nutri');
      });

      it('FALHA hoje: deve remover o usuário criado quando createNutri falha', async () => {
        crudUsuarioMock.createNutri.mockRejectedValue(new Error('falha ao criar nutri'));

        await service.signupNutri(mockNutri()).catch(() => undefined);

        expect(crudUsuarioMock.deleteUsuario).toHaveBeenCalledWith(UUID_BANCO);
      });

      it('FALHA hoje: deve propagar o erro ORIGINAL mesmo se o rollback também falhar', async () => {
        crudUsuarioMock.createNutri.mockRejectedValue(new Error('falha ao criar nutri'));
        crudUsuarioMock.deleteUsuario.mockRejectedValue(new Error('falha no rollback'));

        await expect(service.signupNutri(mockNutri())).rejects.toThrow('falha ao criar nutri');
      });

      it('não deve tentar remover nada se a criação do usuário falhar', async () => {
        crudUsuarioMock.create.mockRejectedValue(new Error('falha ao criar usuário'));

        await expect(service.signupNutri(mockNutri())).rejects.toThrow('falha ao criar usuário');

        expect(crudUsuarioMock.createNutri).not.toHaveBeenCalled();
        expect(crudUsuarioMock.deleteUsuario).not.toHaveBeenCalled();
      });
    });
  });

  // ───────────────────────── signupPaciente ─────────────────────────
  describe('signupPaciente', () => {
    it('deve cadastrar um paciente, retornando nome, email e uma mensagem', async () => {
      const result = await service.signupPaciente(mockPaciente(), NUTRI_UUID);

      expect(result).toEqual({
        nome: 'maria',
        email: 'maria@paciente.com',
        message: 'Cadastro realizado com sucesso',
      });
    });

    it('não deve devolver senha nem uuid na resposta', async () => {
      const result = await service.signupPaciente(mockPaciente(), NUTRI_UUID);

      expect(result).not.toHaveProperty('senha');
      expect(result).not.toHaveProperty('uuid');
    });

    it('deve salvar a senha gerada (geraSenha) já criptografada', async () => {
      // Assume que geraSenha é determinística para o mesmo paciente.
      const senhaGerada = geraSenha(mockPaciente());

      await service.signupPaciente(mockPaciente(), NUTRI_UUID);
      const salvo = crudUsuarioMock.create.mock.calls[0][0];

      expect(salvo.senha).toMatch(BCRYPT_REGEX);
      expect(salvo.senha).not.toBe(senhaGerada);
      expect(await bcrypt.compare(senhaGerada, salvo.senha)).toBe(true);
    });

    it('deve criar o usuário e depois o paciente, vinculado ao nutricionista informado', async () => {
      await service.signupPaciente(mockPaciente(), NUTRI_UUID);

      expect(crudUsuarioMock.createPaciente).toHaveBeenCalledWith(
        expect.objectContaining({ uuid: UUID_BANCO }),
        NUTRI_UUID,
      );
      expect(crudUsuarioMock.create.mock.invocationCallOrder[0]).toBeLessThan(
        crudUsuarioMock.createPaciente.mock.invocationCallOrder[0],
      );
    });

    it('deve lançar exceção se o paciente já estiver cadastrado', async () => {
      crudUsuarioMock.read.mockResolvedValue([mockPaciente()]);

      await expect(service.signupPaciente(mockPaciente(), NUTRI_UUID)).rejects.toThrow(
        new UnauthorizedException('Paciente já cadastrado'),
      );
      expect(crudUsuarioMock.create).not.toHaveBeenCalled();
      expect(crudUsuarioMock.createPaciente).not.toHaveBeenCalled();
    });

    describe('falha na segunda etapa (sem usuário fantasma)', () => {
      it('deve propagar o erro quando createPaciente falha', async () => {
        crudUsuarioMock.createPaciente.mockRejectedValue(new Error('falha ao criar paciente'));

        await expect(service.signupPaciente(mockPaciente(), NUTRI_UUID)).rejects.toThrow(
          'falha ao criar paciente',
        );
      });

      it('FALHA hoje: deve remover o usuário criado quando createPaciente falha', async () => {
        crudUsuarioMock.createPaciente.mockRejectedValue(new Error('falha ao criar paciente'));

        await service.signupPaciente(mockPaciente(), NUTRI_UUID).catch(() => undefined);

        expect(crudUsuarioMock.deleteUsuario).toHaveBeenCalledWith(UUID_BANCO);
      });

      it('FALHA hoje: deve propagar o erro ORIGINAL mesmo se o rollback também falhar', async () => {
        crudUsuarioMock.createPaciente.mockRejectedValue(new Error('falha ao criar paciente'));
        crudUsuarioMock.deleteUsuario.mockRejectedValue(new Error('falha no rollback'));

        await expect(service.signupPaciente(mockPaciente(), NUTRI_UUID)).rejects.toThrow(
          'falha ao criar paciente',
        );
      });

      it('não deve tentar remover nada se a criação do usuário falhar', async () => {
        crudUsuarioMock.create.mockRejectedValue(new Error('falha ao criar usuário'));

        await expect(service.signupPaciente(mockPaciente(), NUTRI_UUID)).rejects.toThrow(
          'falha ao criar usuário',
        );

        expect(crudUsuarioMock.createPaciente).not.toHaveBeenCalled();
        expect(crudUsuarioMock.deleteUsuario).not.toHaveBeenCalled();
      });
    });
  });

  // ───────────────────────── signin (JwtService mockado) ─────────────────────────
  describe('signin', () => {
    let senhaHash: string;

    beforeAll(async () => {
      senhaHash = await bcrypt.hash('senha123', 10);
    });

    beforeEach(() => {
      crudUsuarioMock.read.mockImplementation(async (data: { email: string }) => {
        if (data.email !== 'godofredo@godofredo.com') return [];
        return [
          {
            uuid: UUID,
            nome: 'godofredo',
            email: 'godofredo@godofredo.com',
            senha_hash: senhaHash,
          },
        ];
      });
    });

    const credenciais = { email: 'godofredo@godofredo.com', senha: 'senha123' };

    it('deve retornar access token, refresh token e o usuário com credenciais válidas', async () => {
      jwtServiceMock.signAsync
        .mockResolvedValueOnce('access-mock')
        .mockResolvedValueOnce('refresh-mock');

      const result = await service.signin(credenciais);

      expect(result).toEqual({
        acess_token: 'access-mock',
        refresh_token: 'refresh-mock',
        user: usuarioSessao,
        message: 'Login realizado com sucesso',
      });
    });

    it('deve assinar os dois tokens com payload, secrets e validades corretos', async () => {
      jwtServiceMock.signAsync.mockResolvedValue('token-mock');

      await service.signin(credenciais);

      const payload = {
        id: UUID,
        name: 'godofredo',
        email: 'godofredo@godofredo.com',
        roles: [],
      };
      expect(jwtServiceMock.signAsync).toHaveBeenCalledTimes(2);
      expect(jwtServiceMock.signAsync).toHaveBeenNthCalledWith(1, payload, {
        secret: jwtConstants.secret,
        expiresIn: '600s',
      });
      expect(jwtServiceMock.signAsync).toHaveBeenNthCalledWith(2, payload, {
        secret: jwtConstants.refreshSecret,
        expiresIn: '7d',
      });
    });

    it('deve montar o usuário com o builder (perfil de nutricionista e de paciente)', async () => {
      jwtServiceMock.signAsync.mockResolvedValue('token-mock');

      await service.signin(credenciais);

      expect(usuarioBuilderMock.iniciar).toHaveBeenCalledWith(
        expect.objectContaining({ uuid: UUID, email: 'godofredo@godofredo.com' }),
      );
      expect(usuarioBuilderMock.buildNutricionista).toHaveBeenCalledTimes(1);
      expect(usuarioBuilderMock.buildPaciente).toHaveBeenCalledTimes(1);
    });

    it('deve remover o hash da senha do usuário retornado', async () => {
      jwtServiceMock.signAsync.mockResolvedValue('token-mock');

      const result = await service.signin(credenciais);

      expect(result.user.senha_hash).toBe('');
    });

    it('não deve colocar senha nem hash no payload dos tokens', async () => {
      jwtServiceMock.signAsync.mockResolvedValue('token-mock');

      await service.signin(credenciais);

      for (const [payload] of jwtServiceMock.signAsync.mock.calls) {
        expect(payload).not.toHaveProperty('senha');
        expect(payload).not.toHaveProperty('senha_hash');
      }
    });

    it('deve lançar exceção se o email estiver errado', async () => {
      await expect(
        service.signin({ email: 'EMAIL@ERRADO.com', senha: 'senha123' }),
      ).rejects.toThrow(new UnauthorizedException('Credenciais inválidas'));

      expect(usuarioBuilderMock.iniciar).not.toHaveBeenCalled();
      expect(jwtServiceMock.signAsync).not.toHaveBeenCalled();
    });

    it('deve lançar exceção se a senha estiver errada', async () => {
      await expect(
        service.signin({ email: 'godofredo@godofredo.com', senha: 'senhaERRADA' }),
      ).rejects.toThrow(new UnauthorizedException('Credenciais inválidas'));

      expect(usuarioBuilderMock.iniciar).not.toHaveBeenCalled();
      expect(jwtServiceMock.signAsync).not.toHaveBeenCalled();
    });

    it('deve usar a mesma mensagem para email inexistente e senha errada (não revela qual falhou)', async () => {
      const emailErrado = await service
        .signin({ email: 'x@x.com', senha: 'senha123' })
        .catch((e) => e.message);
      const senhaErrada = await service
        .signin({ email: 'godofredo@godofredo.com', senha: 'errada' })
        .catch((e) => e.message);

      expect(emailErrado).toBe(senhaErrada);
    });

    it('deve lançar exceção quando o read retorna null', async () => {
      crudUsuarioMock.read.mockResolvedValue(null);

      await expect(service.signin(credenciais)).rejects.toThrow(UnauthorizedException);
    });
  });

  // ───────────────────────── roles no JWT (JwtService REAL) ─────────────────────────
  describe('JWT real: roles, assinatura e expiração', () => {

    const jwt = new JwtService({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '600s' },
    });
    let senhaHash: string;
    let realService: AuthService;

    const credenciais = { email: 'godofredo@godofredo.com', senha: 'senha123' };

    beforeAll(async () => {
      senhaHash = await bcrypt.hash('senha123', 10);
    });

    beforeEach(() => {
      realService = criarService(jwt);
      crudUsuarioMock.read.mockResolvedValue([
        { uuid: UUID, nome: 'godofredo', email: 'godofredo@godofredo.com', senha_hash: senhaHash },
      ]);
    });

    const loginCom = (nutri: boolean, paciente: boolean) => {
      usuarioBuilderMock.getUsuario.mockReturnValue(makeUsuarioSessao(nutri, paciente));
      return realService.signin(credenciais);
    };

    it.each([
      { nutri: false, paciente: false, roles: [] as string[] },
      { nutri: true, paciente: false, roles: ['nutricionista'] },
      { nutri: false, paciente: true, roles: ['paciente'] },
      { nutri: true, paciente: true, roles: ['nutricionista', 'paciente'] },
    ])(
      'deve gravar roles=$roles no access e no refresh token (nutri=$nutri, paciente=$paciente)',
      async ({ nutri, paciente, roles }) => {
        const result = await loginCom(nutri, paciente);

        expect(jwt.decode(result.acess_token)).toMatchObject({ id: UUID, roles });
        expect(jwt.decode(result.refresh_token)).toMatchObject({ id: UUID, roles });
      },
    );

    it('deve incluir id, name e email e nunca senha/hash no payload', async () => {
      const result = await loginCom(true, false);
      const payload = jwt.decode(result.acess_token) as Record<string, unknown>;

      expect(payload).toMatchObject({
        id: UUID,
        name: 'godofredo',
        email: 'godofredo@godofredo.com',
      });
      expect(payload).not.toHaveProperty('senha');
      expect(payload).not.toHaveProperty('senha_hash');
    });

    it('access token: assinado com secret e válido por 600s', async () => {
      const result = await loginCom(true, false);

      const payload = await jwt.verifyAsync(result.acess_token, { secret: jwtConstants.secret });
      expect(payload.exp - payload.iat).toBe(600);
    });

    it('refresh token: assinado com refreshSecret e válido por 7 dias', async () => {
      const result = await loginCom(true, false);

      const payload = await jwt.verifyAsync(result.refresh_token, {
        secret: jwtConstants.refreshSecret,
      });
      expect(payload.exp - payload.iat).toBe(7 * 24 * 60 * 60);
    });

    it('os segredos de access e refresh devem ser diferentes (um não valida o outro)', async () => {
      const result = await loginCom(true, false);

      await expect(
        jwt.verifyAsync(result.acess_token, { secret: jwtConstants.refreshSecret }),
      ).rejects.toThrow();
      await expect(
        jwt.verifyAsync(result.refresh_token, { secret: jwtConstants.secret }),
      ).rejects.toThrow();
    });

    it('access token deve expirar após 600s', async () => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2026-11-26T12:00:00.000Z'));
      const result = await loginCom(false, false);

      vi.setSystemTime(new Date('2026-11-26T12:09:59.000Z'));
      await expect(
        jwt.verifyAsync(result.acess_token, { secret: jwtConstants.secret }),
      ).resolves.toBeDefined();

      vi.setSystemTime(new Date('2026-11-26T12:10:01.000Z'));
      await expect(
        jwt.verifyAsync(result.acess_token, { secret: jwtConstants.secret }),
      ).rejects.toThrow('jwt expired');
    });
  });

  // ───────────────────────── getSession ─────────────────────────
  describe('getSession', () => {
    it('deve retornar o usuário da sessão sem o hash da senha', async () => {
      crudUsuarioMock.readUsuarioById.mockResolvedValue([
        { uuid: UUID, nome: 'godofredo', email: 'godofredo@godofredo.com' },
      ]);

      const result = await service.getSession(UUID);

      expect(crudUsuarioMock.readUsuarioById).toHaveBeenCalledWith(UUID);
      expect(usuarioBuilderMock.iniciar).toHaveBeenCalledWith(
        expect.objectContaining({ uuid: UUID }),
      );
      expect(usuarioBuilderMock.buildNutricionista).toHaveBeenCalledTimes(1);
      expect(result).toBe(usuarioSessao);
      expect(result.senha_hash).toBe('');
    });

    it('FALHA hoje: deve montar também o perfil de paciente (a chamada está comentada no service)', async () => {
      crudUsuarioMock.readUsuarioById.mockResolvedValue([{ uuid: UUID }]);

      await service.getSession(UUID);

      expect(usuarioBuilderMock.buildPaciente).toHaveBeenCalledTimes(1);
    });

    it.each([{ retorno: [] }, { retorno: null }])(
      'deve lançar exceção se o usuário não for encontrado (retorno=$retorno)',
      async ({ retorno }) => {
        crudUsuarioMock.readUsuarioById.mockResolvedValue(retorno);

        await expect(service.getSession(UUID)).rejects.toThrow(
          new UnauthorizedException('Utilizador não encontrado'),
        );
        expect(usuarioBuilderMock.iniciar).not.toHaveBeenCalled();
      },
    );
  });

  // ───────────────────────── renovarToken (JwtService REAL) ─────────────────────────
  describe('renovarToken', () => {
    // AJUSTE: espelhe aqui a config do JwtModule.register do seu AuthModule.
    const jwt = new JwtService({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '600s' },
    });
    let realService: AuthService;

    const payloadBase = {
      id: UUID,
      name: 'godofredo',
      email: 'godofredo@godofredo.com',
      roles: ['nutricionista'],
    };
    const refreshValido = (
    extra: Record<string, unknown> = {},
    expiresIn: JwtSignOptions['expiresIn'] = '7d',
    ) =>
    jwt.signAsync(
        { ...payloadBase, ...extra },
        { secret: jwtConstants.refreshSecret, expiresIn },
    );

    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2026-11-26T12:00:00.000Z'));
      realService = criarService(jwt);
    });

    it('deve devolver novo access e refresh token a partir de um refresh válido', async () => {
      const antigo = await refreshValido();
      vi.setSystemTime(new Date('2026-11-26T13:00:00.000Z'));

      const result = await realService.renovarToken(antigo);

      expect(result.acess_token).toEqual(expect.any(String));
      expect(result.refresh_token).toEqual(expect.any(String));
      expect(result.refresh_token).not.toBe(antigo);
    });

    it('deve manter id, nome, email e roles do token antigo', async () => {
      const result = await realService.renovarToken(await refreshValido());

      expect(jwt.decode(result.acess_token)).toMatchObject(payloadBase);
      expect(jwt.decode(result.refresh_token)).toMatchObject(payloadBase);
    });

    it('deve renovar as datas: iat/exp novos, não os do token antigo', async () => {
      const antigo = await refreshValido();
      const expAntigo = (jwt.decode(antigo) as any).exp;
      vi.setSystemTime(new Date('2026-11-26T13:00:00.000Z'));

      const result = await realService.renovarToken(antigo);

      const novo = jwt.decode(result.refresh_token) as any;
      expect(novo.iat).toBe(Math.floor(new Date('2026-11-26T13:00:00.000Z').getTime() / 1000));
      expect(novo.exp).toBeGreaterThan(expAntigo);
      expect(novo.exp - novo.iat).toBe(7 * 24 * 60 * 60);
    });

    it('o novo refresh token deve ser válido com o refreshSecret', async () => {
      const result = await realService.renovarToken(await refreshValido());

      await expect(
        jwt.verifyAsync(result.refresh_token, { secret: jwtConstants.refreshSecret }),
      ).resolves.toMatchObject({ id: UUID });
    });

    it('o novo access token deve ser válido com o secret e expirar em 600s', async () => {
      // Depende da config default do JwtModule, pois o service assina sem secret/expiresIn.
      const result = await realService.renovarToken(await refreshValido());

      const payload = await jwt.verifyAsync(result.acess_token, { secret: jwtConstants.secret });
      expect(payload.exp - payload.iat).toBe(600);
    });

    it('deve rejeitar refresh token expirado', async () => {
      const antigo = await refreshValido();
      vi.setSystemTime(new Date('2026-12-04T12:00:00.000Z')); // 8 dias depois

      await expect(realService.renovarToken(antigo)).rejects.toThrow(
        new UnauthorizedException('Refresh token inválido ou expirado. Faça login novamente.'),
      );
    });

    it('deve aceitar o refresh token imediatamente antes de expirar', async () => {
      const antigo = await refreshValido();
      vi.setSystemTime(new Date('2026-12-03T11:59:59.000Z')); // 6d 23h 59m 59s depois

      await expect(realService.renovarToken(antigo)).resolves.toBeDefined();
    });

    it('deve rejeitar um ACCESS token usado como refresh token', async () => {
      const access = await jwt.signAsync(payloadBase, { secret: jwtConstants.secret });

      await expect(realService.renovarToken(access)).rejects.toThrow(UnauthorizedException);
    });

    it('deve rejeitar token assinado com outro segredo (roles forjadas)', async () => {
      const forjado = await jwt.signAsync(
        { ...payloadBase, roles: ['nutricionista', 'admin'] },
        { secret: 'segredo-do-atacante', expiresIn: '7d' },
      );

      await expect(realService.renovarToken(forjado)).rejects.toThrow(UnauthorizedException);
    });

    it('deve rejeitar token adulterado (payload trocado, assinatura antiga)', async () => {
      const [h, , s] = (await refreshValido()).split('.');
      const payloadFalso = Buffer.from(
        JSON.stringify({ ...payloadBase, roles: ['nutricionista'], id: 'outro-usuario' }),
      ).toString('base64url');

      await expect(realService.renovarToken(`${h}.${payloadFalso}.${s}`)).rejects.toThrow(
        UnauthorizedException,
      );
    });

    it.each(['', 'lixo', 'a.b.c'])('deve rejeitar token malformado (%j)', async (token) => {
      await expect(realService.renovarToken(token)).rejects.toThrow(UnauthorizedException);
    });

    it.todo('deve rejeitar refresh token de usuário que foi removido do banco');
    it.todo('deve refletir mudança de roles do usuário ao renovar (hoje copia as roles do token antigo)');
    it.todo('deve invalidar o refresh token antigo após a renovação (rotação)');
  });

  // ───────────────────────── pendentes ─────────────────────────
  describe('pendentes', () => {
    it.todo('DTOs de cadastro: dados inválidos (email, CRN, CPF, senha curta) → 400 via ValidationPipe (e2e)');
    it.todo('signupNutri/signupPaciente: rollback real no banco de teste (nenhum usuário fantasma em usuario)');
    it.todo('signin: dois logins concorrentes não misturam dados (UsuarioBuilder compartilhado)');
    it.todo('rotas públicas (signin/signup) vs protegidas (getSession) com guard real (e2e)');
  });
});