import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './DTOs/LoginDto.js';
import { CRUDUsuario } from '../usuarios/crud-usuarios.service.js';
import { CadastroNutricionistaDto } from './DTOs/cadastroNutriDto.js';
import { v4 as uuidv4 } from 'uuid';
import { Usuario } from '../usuarios/entities/usuario.entity.js';
import { UsuarioBuilder } from '../usuarios/usuario-builder.service.js';
import { jwtConstants } from './constants.js';
import { CadastroPacienteDto } from './DTOs/cadastroPacienteDto.js';
import { randomBytes } from 'crypto';

@Injectable() //diz pro nest que é um providers
export class AuthService {
    constructor(private jwtService: JwtService, private crudUsuarioService: CRUDUsuario, private usuarioBuilder: UsuarioBuilder) {} 

    async signupNutri(data: CadastroNutricionistaDto) {
        const userAlreadyExists = await this.crudUsuarioService.read(data);
        const nutriAlreadyExists = await this.crudUsuarioService.readNutriByCrn(data.crn);

        if (userAlreadyExists.length !== 0) {
            throw new UnauthorizedException('Usuário já cadastrado');
        }

        if (nutriAlreadyExists.length !== 0) {
            throw new UnauthorizedException('CRN já cadastrado');
        }

        const hashedPassword = await bcrypt.hash(data.senha, 10);  
        data.senha = hashedPassword;
        
        data.uuid = await this.crudUsuarioService.create(data);
        this.crudUsuarioService.createNutri(data);
        
        return { 
                nome: data.nome,
                email: data.email,
                message: 'Cadastro realizado com sucesso'
        };
    }

    async signin(data: LoginDto) {
    const result = await this.crudUsuarioService.read(data);

        if (!result || result.length === 0) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const userData : Usuario = JSON.parse(JSON.stringify(result[0]));
        const passwordMatches = await bcrypt.compare(data.senha, userData.senha_hash);

        if (!passwordMatches) {
            throw new UnauthorizedException('Credenciais inválidas');
        }
        // construindo usuario com builder
        this.usuarioBuilder.iniciar(userData);
        const roles: string[] = [];

        // constroi da nutri
        await this.usuarioBuilder.buildNutricionista();
        if (this.usuarioBuilder.getUsuario().perfilNutricionista) {
            roles.push('nutricionista');
        }
        // pega o perfil do utilizador montado
        const utilizadorSessao = this.usuarioBuilder.getUsuario();

        utilizadorSessao.senha_hash = ""; // remove a senha hash antes de enviar para o front

        const payload = {
            id: userData.uuid,
            name: userData.nome, 
            email: userData.email,
            roles: roles 
        };

        const accessToken = await this.jwtService.signAsync(payload, {
            secret: jwtConstants.secret,
            expiresIn: '600s'
        }); 
        
        // Gera o Refresh Token com a chave de refresh e validade de 7 dias
        const refreshToken = await this.jwtService.signAsync(payload, {
            secret: jwtConstants.refreshSecret,
            expiresIn: '7d' 
        });

        return {
            acess_token: accessToken, 
            refresh_token: refreshToken, 
            user: utilizadorSessao,
            message: 'Login realizado com sucesso'
        };
    }

    async getSession(uuid: string) {
        const result = await this.crudUsuarioService.readUsuarioById(uuid);
        if (!result || result.length === 0) {
            throw new UnauthorizedException('Utilizador não encontrado');
        }

        const userData: any = result[0];
        
        this.usuarioBuilder.iniciar(userData);
        await this.usuarioBuilder.buildNutricionista();
       // await this.usuarioBuilder.buildPaciente();

        const utilizadorSessao = this.usuarioBuilder.getUsuario();
        utilizadorSessao.senha_hash = ""; // Remove a senha

        return utilizadorSessao;
    }
   async renovarToken(refreshTokenAntigo: string) {
        try {
            // Verifica se o refresh token é válido e não expirou
            const payload = await this.jwtService.verifyAsync(refreshTokenAntigo, { 
                secret: jwtConstants.refreshSecret 
            });
            
            // Remove as datas antigas do payload para gerar novos tokens limpos
            delete payload.iat;
            delete payload.exp;

            // Gera novos tokens
            const novoAccessToken = await this.jwtService.signAsync(payload);
            const novoRefreshToken = await this.jwtService.signAsync(payload, { 
                secret: jwtConstants.refreshSecret, 
                expiresIn: '7d' 
            });
            
            return { 
                acess_token: novoAccessToken, 
                refresh_token: novoRefreshToken 
            };
        } catch (error) {
            throw new UnauthorizedException('Refresh token inválido ou expirado. Faça login novamente.');
        }
   }
    async signupPaciente(data: CadastroPacienteDto, uuidNutri: string) {
        const existe = await this.crudUsuarioService.read({ email: data.email } as any);
        if (existe.length !== 0) throw new UnauthorizedException('Usuário já cadastrado');

        // senha temporária aleatória: o paciente define a real no primeiro acesso
        const senhaTemp = randomBytes(16).toString('hex');
        const hash = await bcrypt.hash(senhaTemp, 10);

        const uuid = await this.crudUsuarioService.create(
            { nome: data.nome, email: data.email, senha: hash } as any,
        );

        await this.crudUsuarioService.createPaciente(uuid, uuidNutri, data.meta, data.data_nascimento);
        await this.crudUsuarioService.createMedicao(uuid, data);
        await this.crudUsuarioService.vincularRestricoes(uuid, data.restricoes);

        return { uuid, nome: data.nome, email: data.email, message: 'Paciente cadastrado com sucesso' };
    }
}
