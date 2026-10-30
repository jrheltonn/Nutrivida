import { Test } from '@nestjs/testing';
import { AuthService } from '../auth.service.js'; 
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { CRUDUsuario } from '../../usuarios/crud-usuarios.service.js';

const crudUsuarioMock = {
    create: vi.fn(),
    read: vi.fn(),
    createNutri: vi.fn(),
};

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

        crudUsuarioMock.read.mockResolvedValue([]);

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
                        uuid: "9294ef9d-49a8-4b42-ac6b-4e4336c2f704",
                        nome: "godofredo",
                        email: "godofredo@godofredo.com",
                        senhaHash,
                    },
                ];
            });
        });

        it('deve retornar o access token com as credenciais validas', async () => {
            jwtServiceMock.signAsync.mockResolvedValue('mockToken'); //singup usa o mockTocken no lugar do accessToken
            const result = await service.signin({
                email: 'godofredo@godofredo.com',
                senha: 'senha123'
            });
            expect(jwtServiceMock.signAsync).toHaveBeenCalledWith({
                id: '9294ef9d-49a8-4b42-ac6b-4e4336c2f704',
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



