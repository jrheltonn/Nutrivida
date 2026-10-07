import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service.js'; 
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';

describe('AuthService', () => {
    let service: AuthService

    const jwtServiceMock = {
        signAsync: vi.fn(),
    };

    const mockUsuario = () => ({
        nome:   'godofredo',
        email:  'godofredo@godofredo.com',
        senha:  'senha123'
    });

    beforeEach(async () => {
        vi.clearAllMocks();
        const module = await Test.createTestingModule({

            providers: [
                AuthService,
                {
                    provide: JwtService,
                    useValue: jwtServiceMock 
                }
            ]

        }).compile();

        service = module.get<AuthService>(AuthService);
    });
 
    it('consegue criar uma instancia de auth service', async () => {
        expect(service).toBeDefined();
    });




    describe('signup', () => {

        it('deve cadastrar um usuário, retornando seu nome, email, e uma mensagem', async () => {
            const result = await service.signup(mockUsuario());
            expect(result).toEqual({
                nome:   'godofredo',
                email:  'godofredo@godofredo.com',
                message: 'Cadastro realizado com sucesso' 
            })
        });

        it('deve encriptar a senha corretamente', async () => {

            await service.signup(mockUsuario());
            const usuario_salvo = service['mockDatabase'][0];
            expect(usuario_salvo.senha).not.toBe('senha123');
            expect(await bcrypt.compare('senha123', usuario_salvo.senha)).toBe(true);
        });

        it('deve lancar uma exeção caso o usuario ja esteja cadastrado', async () => {

            await service.signup(mockUsuario());
            await expect(service.signup(mockUsuario())).rejects.toThrow(
                new UnauthorizedException('Usuário já cadastrado'),
            );
        });

    });


    describe('signin', () => {

        beforeEach(async () => {
            await service.signup(mockUsuario());
        })

        it('deve retornar o access token com as credenciais validas', async () => {
            jwtServiceMock.signAsync.mockResolvedValue('mockToken'); //singup usa o mockTocken no lugar do accessToken
            const result = await service.signin({
                email: 'godofredo@godofredo.com',
                senha: 'senha123'
            });
            expect(jwtServiceMock.signAsync).toHaveBeenCalledWith({
                name: 'godofredo',
                email: 'godofredo@godofredo.com'
            });
            expect(result).toEqual({
                acess_token: 'mockToken',
                message: 'Login realizado com sucesso'
            });
        })

        it('deve lancar uma execao se o email estiver errado', async () => {
            await expect(service.signin({email: 'EMAIL@ERRADO.com', senha: 'senha123'})).rejects.toThrow(
                new UnauthorizedException('Credenciais inválidas'),
            )
            expect(jwtServiceMock.signAsync).not.toHaveBeenCalled();
        });

        it('deve lancar uma execao se a senha estiver errada', async () => {
            await expect(service.signin({email: 'godofredo@godofredo.com', senha: 'senhaERRADA'})).rejects.toThrow(
                new UnauthorizedException('Credenciais inválidas'),
            )
            expect(jwtServiceMock.signAsync).not.toHaveBeenCalled();
        });

    });





});






