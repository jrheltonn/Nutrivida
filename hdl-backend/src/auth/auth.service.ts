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
        let user : Usuario = JSON.parse(JSON.stringify(result));
        
        if (!user) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const passwordMatches = await bcrypt.compare(data.senha, user.senhaHash); 

        if (!passwordMatches) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const accessToken = await this.jwtService.signAsync({
            id: user.uuid, // quando tiver um id no banco de dados, adicionar aqui
            name: user.nome, 
            email: user.email
        }); 

        return {
            acess_token: accessToken, 
            message: 'Login realizado com sucesso'
        };
    }
}
