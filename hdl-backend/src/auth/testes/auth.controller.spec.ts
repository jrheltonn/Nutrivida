import { Test } from "@nestjs/testing";
import { UnauthorizedException } from '@nestjs/common';
import { AuthController } from ".././auth.controller.js";
import { AuthService } from ".././auth.service.js";
import { AuthGuard } from '.././auth.guard.js';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';

const UUID = '9294ef9d-49a8-4b42-ac6b-4e4336c2f704';

const authServiceMock = {
    getSession: vi.fn(),
    signupNutri: vi.fn(),
    signin: vi.fn(),
    renovarToken: vi.fn(),
};
 
describe('AuthController', () => {
    let controller: AuthController;

    beforeEach(async () => {
        vi.resetAllMocks();
 
        const module = await Test.createTestingModule({

            controllers: [AuthController],
            providers: [
                {
                    provide: AuthService,
                    useValue: authServiceMock 
                },
            ]

        })

        .overrideGuard(AuthGuard)
        .useValue({ canActivate: () => true })
        .compile();

        controller = module.get<AuthController>(AuthController);
    });



    it('consegue criar uma instancia de auth controller', async () => {
        expect(controller).toBeDefined();
    });


    describe('signup (POST auth/signup/nutricionista)', () => {
        const body = {
            nome: 'godofredo',
            email: 'godofredo@godofredo.com',
            senha: 'senha123',
            crn: 'CRN-1 1234',
        };
 
        it('deve chamar authService.signupNutri com o body e retornar o resultado', async () => {
            const resposta = {
                nome: 'godofredo',
                email: 'godofredo@godofredo.com',
                message: 'Cadastro realizado com sucesso',
            };
            authServiceMock.signupNutri.mockResolvedValue(resposta);
 
            const result = await controller.signupNutri(body as any);
 
            expect(authServiceMock.signupNutri).toHaveBeenCalledTimes(1);
            expect(authServiceMock.signupNutri).toHaveBeenCalledWith(body);
            expect(result).toEqual(resposta);
        });
 
        it('deve propagar a excecao lancada pelo service', async () => {
            authServiceMock.signupNutri.mockRejectedValue(
                new UnauthorizedException('CRN já cadastrado'),
            );
 
            await expect(controller.signupNutri(body as any)).rejects.toThrow(
                new UnauthorizedException('CRN já cadastrado'),
            );
        });
    });


    describe('signin (POST auth/signin/nutricionista)', () => {
        const body = { email: 'godofredo@godofredo.com', senha: 'senha123' };
 
        it('deve chamar authService.signin com o body e retornar os tokens', async () => {
            const resposta = {
                acess_token: 'access-mock',
                refresh_token: 'refresh-mock',
                user: { uuid: UUID },
                message: 'Login realizado com sucesso',
            };
            authServiceMock.signin.mockResolvedValue(resposta);
 
            const result = await controller.signin(body);
 
            expect(authServiceMock.signin).toHaveBeenCalledTimes(1);
            expect(authServiceMock.signin).toHaveBeenCalledWith(body);
            expect(result).toEqual(resposta);
        });
 
        it('deve propagar a excecao lancada pelo service', async () => {
            authServiceMock.signin.mockRejectedValue(
                new UnauthorizedException('Credenciais inválidas'),
            );
 
            await expect(controller.signin(body)).rejects.toThrow(
                new UnauthorizedException('Credenciais inválidas'),
            );
        });
    });

    
    describe('obterSessaoAtual (GET auth/me)', () => {
        it('deve buscar a sessao usando o id do usuario presente no request', async () => {
            const sessao = { uuid: UUID, nome: 'godofredo', senha_hash: '' };
            authServiceMock.getSession.mockResolvedValue(sessao);
 
            const result = await controller.obterSessaoAtual({ user: { id: UUID } });
 
            expect(authServiceMock.getSession).toHaveBeenCalledWith(UUID);
            expect(result).toEqual(sessao);
        });
 
        it('deve propagar a excecao se o usuario nao for encontrado', async () => {
            authServiceMock.getSession.mockRejectedValue(
                new UnauthorizedException('Utilizador não encontrado'),
            );
 
            await expect(
                controller.obterSessaoAtual({ user: { id: UUID } }),
            ).rejects.toThrow(new UnauthorizedException('Utilizador não encontrado'));
        });
    });


    describe('protectedRoute (GET auth/protected)', () => {
        it('deve retornar o usuario presente no request', async () => {
            const user = { id: UUID, name: 'godofredo', roles: ['nutricionista'] };
 
            const result = await controller.protectedRoute({ user });
 
            expect(result).toEqual(user);
        });
    });


    describe('renovarAcesso (POST auth/refresh)', () => {
        it('deve chamar authService.renovarToken com o refresh token e retornar o novo par', async () => {
            const resposta = { acess_token: 'novo-access', refresh_token: 'novo-refresh' };
            authServiceMock.renovarToken.mockResolvedValue(resposta);
 
            const result = await controller.renovarAcesso('refresh-antigo');
 
            expect(authServiceMock.renovarToken).toHaveBeenCalledWith('refresh-antigo');
            expect(result).toEqual(resposta);
        });
 
        it.each([undefined, null, ''])(
            'deve lancar UnauthorizedException sem chamar o service quando o refresh token for %j',
            async (tokenInvalido) => {
                await expect(
                    controller.renovarAcesso(tokenInvalido as any),
                ).rejects.toThrow(new UnauthorizedException('Refresh token não fornecido'));
 
                expect(authServiceMock.renovarToken).not.toHaveBeenCalled();
            },
        );
 
        it('deve propagar a excecao se o service rejeitar o token', async () => {
            authServiceMock.renovarToken.mockRejectedValue(
                new UnauthorizedException(
                    'Refresh token inválido ou expirado. Faça login novamente.',
                ),
            );
 
            await expect(controller.renovarAcesso('refresh-expirado')).rejects.toThrow(
                new UnauthorizedException(
                    'Refresh token inválido ou expirado. Faça login novamente.',
                ),
            );
        });
    });


    describe('protecao por AuthGuard', () => {
        // Os guards agora sao globais (APP_GUARD no AppModule), por isso a
        // verificacao e feita pela metadata @IsPublic(), nao por @UseGuards.
        const ehPublica = (metodo: Function) =>
            Reflect.getMetadata(IS_PUBLIC_KEY, metodo) === true;

        it.each(['obterSessaoAtual', 'protectedRoute'] as const)(
            'a rota %s deve ser protegida (nao publica)',
            (nomeDoMetodo) => {
                expect(ehPublica(AuthController.prototype[nomeDoMetodo])).toBe(false);
            },
        );

        it.each(['signupNutri', 'signin', 'renovarAcesso'] as const)(
            'a rota %s deve ser publica',
            (nomeDoMetodo) => {
                expect(ehPublica(AuthController.prototype[nomeDoMetodo])).toBe(true);
            },
        );
    });


});