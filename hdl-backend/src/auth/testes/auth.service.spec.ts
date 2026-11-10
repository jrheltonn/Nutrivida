import { Test } from '@nestjs/testing';
import { AuthService } from '.././auth.service.js'; 
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { CRUDUsuario } from '../../usuarios/crud-usuarios.service.js';
import { UsuarioBuilder } from '../../usuarios/usuario-builder.service.js';
import { jwtConstants } from '.././constants.js';

const UUID = '9294ef9d-49a8-4b42-ac6b-4e4336c2f704';

const crudUsuarioMock = {
    create: vi.fn(),
    read: vi.fn(),
    createNutri: vi.fn(),
    readNutriByCrn: vi.fn(),
    readUsuarioById: vi.fn()
};

const jwtServiceMock = {
    signAsync: vi.fn(),
    verifyAsync: vi.fn(),
};

const usuarioBuilderMock = {
    iniciar: vi.fn(),
    buildNutricionista: vi.fn(),
    getUsuario: vi.fn(),
};

const makeUsuarioSessao = (comPerfilNutri = false) => ({
    uuid: UUID,
    nome: 'godofredo',
    email: 'godofredo@godofredo.com',
    senha_hash: 'hash-que-deve-ser-removido',
    perfilNutricionista: comPerfilNutri ? { crn: 'CRN-1 1234' } : undefined,
});

describe('AuthService', () => {
    let service: AuthService
    let usuarioSessao: ReturnType<typeof makeUsuarioSessao>;

    const mockUsuario = () => ({
        nome: 'godofredo',
        email: 'godofredo@godofredo.com',
        senha: 'senha123',
        uuid: UUID,
        crn: 'CRN-1 1234',
    });

    beforeEach(async () => {
        vi.resetAllMocks();

        crudUsuarioMock.read.mockResolvedValue([]);
        crudUsuarioMock.readNutriByCrn.mockResolvedValue([]);
        crudUsuarioMock.create.mockResolvedValue('uuid-gerado-pelo-banco');

        usuarioSessao = makeUsuarioSessao();
        usuarioBuilderMock.buildNutricionista.mockResolvedValue(undefined);
        usuarioBuilderMock.getUsuario.mockReturnValue(usuarioSessao);

        const module = await Test.createTestingModule({

            providers: [
                AuthService,
                {
                    provide: JwtService,
                    useValue: jwtServiceMock 
                },
                {
                    provide: CRUDUsuario,
                    useValue: crudUsuarioMock,
                },
                {
                    provide: UsuarioBuilder,
                    useValue: usuarioBuilderMock
                },
            ],

        }).compile();

        service = module.get<AuthService>(AuthService);
    });
 





    it('consegue criar uma instancia de auth service', async () => {
        expect(service).toBeDefined();
    });


    describe('signupNutri', () => {

         it('deve cadastrar um nutricionista, retornando nome, email e uma mensagem', async () => {
            const result = await service.signupNutri(mockUsuario());

            expect(result).toEqual({
                nome: 'godofredo',
                email: 'godofredo@godofredo.com',
                message: 'Cadastro realizado com sucesso',
            });
        });

        it('deve encriptar a senha do nutricionista corretamente', async () => {
            await service.signupNutri(mockUsuario());
            const usuarioSalvo = crudUsuarioMock.create.mock.calls[0][0];
 
            expect(usuarioSalvo.senha).not.toBe('senha123');
            expect(await bcrypt.compare('senha123', usuarioSalvo.senha)).toBe(true);
        });

        it('deve criar o usuário e depois o nutricionista com o uuid retornado pelo create', async () => {
            await service.signupNutri(mockUsuario());
 
            expect(crudUsuarioMock.create).toHaveBeenCalledTimes(1);
            expect(crudUsuarioMock.createNutri).toHaveBeenCalledTimes(1);
            expect(crudUsuarioMock.createNutri).toHaveBeenCalledWith(
                expect.objectContaining({
                    uuid: 'uuid-gerado-pelo-banco',
                    crn: 'CRN-1 1234',
                }),
            );
        });

        it('deve lancar uma excecao caso o notricionista ja esteja cadastrado', async () => {
            crudUsuarioMock.read.mockResolvedValue([mockUsuario()]);
 
            await expect(service.signupNutri(mockUsuario())).rejects.toThrow(
                new UnauthorizedException('Usuário já cadastrado'),
            );
            expect(crudUsuarioMock.create).not.toHaveBeenCalled();
            expect(crudUsuarioMock.createNutri).not.toHaveBeenCalled();
        });

        it('deve lancar uma excecao caso o CRN ja esteja cadastrado', async () => {
            crudUsuarioMock.readNutriByCrn.mockResolvedValue([{ crn: 'CRN-1 1234' }]);
 
            await expect(service.signupNutri(mockUsuario())).rejects.toThrow(
                new UnauthorizedException('CRN já cadastrado'),
            );
            expect(crudUsuarioMock.readNutriByCrn).toHaveBeenCalledWith('CRN-1 1234');
            expect(crudUsuarioMock.create).not.toHaveBeenCalled();
            expect(crudUsuarioMock.createNutri).not.toHaveBeenCalled();
        });

    }); 

    describe('signup', () => {

        it('deve cadastrar um usuário, retornando seu nome, email, e uma mensagem', async () => {
            const result = await service.signupNutri(mockUsuario());
            expect(result).toEqual({
                nome:   'godofredo',
                email:  'godofredo@godofredo.com',
                message: 'Cadastro realizado com sucesso' 
            })
        });

        it('deve encriptar a senha corretamente', async () => {
            await service.signupNutri(mockUsuario());
            const usuarioSalvo = crudUsuarioMock.create.mock.calls[0][0];

            expect(usuarioSalvo.senha).not.toBe('senha123');
            expect(await bcrypt.compare('senha123', usuarioSalvo.senha)).toBe(true);
        });

        it('deve lancar uma exeção caso o usuario ja esteja cadastrado', async () => {
            crudUsuarioMock.read.mockResolvedValueOnce([]).mockResolvedValueOnce([mockUsuario()]);

            await service.signupNutri(mockUsuario());
            await expect(service.signupNutri(mockUsuario())).rejects.toThrow(
                new UnauthorizedException('Usuário já cadastrado'),
            );
        });

    });


    describe('signin', () => {

        beforeEach(async () => {
            const senhaHash = await bcrypt.hash("senha123", 10);

            crudUsuarioMock.read.mockImplementation(async (data) => {
                if (data.email !== "godofredo@godofredo.com") {
                    return [];
                }

                return [
                    {
                        uuid: UUID,
                        nome: "godofredo",
                        email: "godofredo@godofredo.com",
                        senha_hash: senhaHash,
                    },
                ];
            });
        });

        it('deve retornar access token, refresh token e o usuario com credenciais validas', async () => {

            jwtServiceMock.signAsync
                .mockResolvedValueOnce('access-mock')
                .mockResolvedValueOnce('refresh-mock');
 
            const result = await service.signin({
                email: 'godofredo@godofredo.com',
                senha: 'senha123',
            });
 
            expect(result).toEqual({
                acess_token: 'access-mock',
                refresh_token: 'refresh-mock',
                user: usuarioSessao,
                message: 'Login realizado com sucesso',
            })

        })

        it('deve assinar os dois tokens com o payload, secrets e validades corretos', async () => {
            jwtServiceMock.signAsync.mockResolvedValue('token-mock');
 
            await service.signin({ email: 'godofredo@godofredo.com', senha: 'senha123' });
 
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

        it('deve montar o usuario com o builder', async () => {
            jwtServiceMock.signAsync.mockResolvedValue('token-mock');
 
            await service.signin({ email: 'godofredo@godofredo.com', senha: 'senha123' });
 
            expect(usuarioBuilderMock.iniciar).toHaveBeenCalledWith(
                expect.objectContaining({ uuid: UUID, email: 'godofredo@godofredo.com' }),
            );
            expect(usuarioBuilderMock.buildNutricionista).toHaveBeenCalledTimes(1);
        });

        it('deve remover o hash da senha do usuario retornado', async () => {
            jwtServiceMock.signAsync.mockResolvedValue('token-mock');
 
            const result = await service.signin({
                email: 'godofredo@godofredo.com',
                senha: 'senha123',
            });
 
            expect(result.user.senha_hash).toBe('');
        });

        it('deve incluir a role "nutricionista" quando o usuario tem perfil de nutricionista', async () => {
            usuarioBuilderMock.getUsuario.mockReturnValue(makeUsuarioSessao(true));
            jwtServiceMock.signAsync.mockResolvedValue('token-mock');
 
            await service.signin({ email: 'godofredo@godofredo.com', senha: 'senha123' });
 
            expect(jwtServiceMock.signAsync).toHaveBeenNthCalledWith(
                1,
                expect.objectContaining({ roles: ['nutricionista'] }),
                expect.anything(),
            );
        });

        it('deve lancar uma excecao se o email estiver errado', async () => {
            await expect(
                service.signin({ email: 'EMAIL@ERRADO.com', senha: 'senha123' }),
            ).rejects.toThrow(new UnauthorizedException('Credenciais inválidas'));
 
            expect(usuarioBuilderMock.iniciar).not.toHaveBeenCalled();
            expect(jwtServiceMock.signAsync).not.toHaveBeenCalled();
        });

        it('deve lancar uma excecao se a senha estiver errada', async () => {
            await expect(
                service.signin({ email: 'godofredo@godofredo.com', senha: 'senhaERRADA' }),
            ).rejects.toThrow(new UnauthorizedException('Credenciais inválidas'));
 
            expect(usuarioBuilderMock.iniciar).not.toHaveBeenCalled();
            expect(jwtServiceMock.signAsync).not.toHaveBeenCalled();
        });

    });


    describe('getSession', () => {

        it('deve retornar o usuario da sessao sem o hash da senha', async () => {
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
 
        it('deve lancar uma excecao se o usuario nao for encontrado', async () => {
            crudUsuarioMock.readUsuarioById.mockResolvedValue([]);
 
            await expect(service.getSession(UUID)).rejects.toThrow(
                new UnauthorizedException('Utilizador não encontrado'),
            );
            expect(usuarioBuilderMock.iniciar).not.toHaveBeenCalled();
        });

    });


    describe('renovarToken', () => {

        const payloadDoToken = () => ({
            id: UUID,
            name: 'godofredo',
            email: 'godofredo@godofredo.com',
            roles: ['nutricionista'],
            iat: 1700000000,
            exp: 1700000600,
        });

        it('deve validar o refresh token com o refreshSecret', async () => {
            jwtServiceMock.verifyAsync.mockResolvedValue(payloadDoToken());
            jwtServiceMock.signAsync.mockResolvedValue('token-mock');
 
            await service.renovarToken('refresh-antigo');
 
            expect(jwtServiceMock.verifyAsync).toHaveBeenCalledWith('refresh-antigo', {
                secret: jwtConstants.refreshSecret,
            });
        });

        it('deve gerar novos tokens a partir do payload sem iat e exp', async () => {
            jwtServiceMock.verifyAsync.mockResolvedValue(payloadDoToken());
            jwtServiceMock.signAsync
                .mockResolvedValueOnce('novo-access')
                .mockResolvedValueOnce('novo-refresh');
 
            const result = await service.renovarToken('refresh-antigo');
 
            const payloadLimpo = {
                id: UUID,
                name: 'godofredo',
                email: 'godofredo@godofredo.com',
                roles: ['nutricionista'],
            };
 
            expect(jwtServiceMock.signAsync).toHaveBeenCalledTimes(2);
            expect(jwtServiceMock.signAsync).toHaveBeenNthCalledWith(1, payloadLimpo);
            expect(jwtServiceMock.signAsync).toHaveBeenNthCalledWith(2, payloadLimpo, {
                secret: jwtConstants.refreshSecret,
                expiresIn: '7d',
            });
            expect(result).toEqual({
                acess_token: 'novo-access',
                refresh_token: 'novo-refresh',
            });
        });

        it('deve lancar uma excecao se o refresh token for invalido ou expirado', async () => {
            jwtServiceMock.verifyAsync.mockRejectedValue(new Error('jwt expired'));
 
            await expect(service.renovarToken('refresh-invalido')).rejects.toThrow(
                new UnauthorizedException(
                    'Refresh token inválido ou expirado. Faça login novamente.',
                ),
            );
            expect(jwtServiceMock.signAsync).not.toHaveBeenCalled();
        });

    });



});



