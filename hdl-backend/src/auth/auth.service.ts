import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './DTOs/LoginDto.js';
import { CRUDUsuario } from '../usuarios/crud-usuarios.service.js';
import { CadastroNutricionistaDto } from './DTOs/cadastroNutriDto.js';
import { v4 as uuidv4 } from 'uuid';
import { Usuario } from '../usuarios/entities/usuario.entity.js';

@Injectable() //diz pro nest que é um providers
export class AuthService {
    constructor(private jwtService: JwtService, private crudUsuarioService: CRUDUsuario) {} 

    async signupNutri(data: CadastroNutricionistaDto) {
        const userAlreadyExists = await this.crudUsuarioService.read(data);

        if (userAlreadyExists.length !== 0) {
            throw new UnauthorizedException('Usuário já cadastrado');
        }

        const hashedPassword = await bcrypt.hash(data.senha, 10);  
        data.senha = hashedPassword;
        data.uuid = uuidv4();

        await this.crudUsuarioService.create(data);
        await this.crudUsuarioService.createNutri(data);
        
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
    const userData: any = result[0];
             
    const passwordMatches = await bcrypt.compare(data.senha, userData.senha_hash); 

    if (!passwordMatches) {
        throw new UnauthorizedException('Credenciais inválidas');
    }

    const roles: string[] = [];
    // verifica se UUID existe na tabela de nutricionista
    const isNutri = await this.crudUsuarioService.readNutri(userData.uuid);
    if (isNutri && isNutri.length > 0) {
        roles.push('nutricionista');
    }
    // verifica se UUID existe na tabela de pacientes
    const isPaciente = await this.crudUsuarioService.readPaciente(userData.uuid);
    if (isPaciente && isPaciente.length > 0) {
        roles.push('paciente');
    }
    
    //adicionar a de responsavel também

    const accessToken = await this.jwtService.signAsync({
        id: userData.uuid,
        name: userData.nome, 
        email: userData.email,
        roles: roles
    }); 

    return {
        acess_token: accessToken, 
        message: 'Login realizado com sucesso'
    };
    }
}
