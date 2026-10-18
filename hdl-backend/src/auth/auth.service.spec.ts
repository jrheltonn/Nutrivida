import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service.js'; 
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { Usuario } from '../usuarios/entities/usuario.entity.js';

describe('AuthService', () => {
    let service: AuthService

    const jwtServiceMock = {
        signAsync: vi.fn(),
    };

    const mockUsuario = () => ({
        nome:   'godofredo',
        email:  'godofredo@godofredo.com',
        senha:  'senha123',
        uuid: '9294ef9d-49a8-4b42-ac6b-4e4336c2f704',
        crn: 'CRN-1 1234'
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
            const result = await service.signupNutri(mockUsuario());
            expect(result).toEqual({
                nome:   'godofredo',
                email:  'godofredo@godofredo.com',
                message: 'Cadastro realizado com sucesso' 
            })
        });

        it('deve encriptar a senha corretamente', async () => {

            await service.signupNutri(mockUsuario());
            const resultado_querie = await service['crudUsuarioService'].read(mockUsuario());
            const usuario_salvo : Usuario = JSON.parse(JSON.stringify(resultado_querie));
            expect(usuario_salvo.senhaHash).not.toBe('senha123');
            expect(await bcrypt.compare('senha123', usuario_salvo.senhaHash)).toBe(true);
        });

        it('deve lancar uma exeção caso o usuario ja esteja cadastrado', async () => {

            await service.signupNutri(mockUsuario());
            await expect(service.signupNutri(mockUsuario())).rejects.toThrow(
                new UnauthorizedException('Usuário já cadastrado'),
            );
        });

    });


    describe('signin', () => {

        beforeEach(async () => {
            await service.signupNutri(mockUsuario());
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






