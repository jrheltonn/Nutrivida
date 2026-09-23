import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CadastroDto } from './DTOs/cadastroDto.js';
import { LoginDto } from './DTOs/LoginDto.js';

@Injectable() //diz pro nest que é um providers
export class AuthService {
    constructor(private jwtService: JwtService) {}

    private mockDatabase: CadastroDto[] = [];

    async signup(data: CadastroDto) {
        const userAlreadyExists = this.mockDatabase.find(u => u.email === data.email); //substituir por uma consulta real ao banco de dados dps

        if (userAlreadyExists) {
            throw new UnauthorizedException('Usuário já cadastrado');
        }

        const hashedPassword = await bcrypt.hash(data.senha, 10);  

        data.senha = hashedPassword;

        this.mockDatabase.push(data); //subtituir por uma inserção real no banco de dados dps

        console.log('Banco de dados atual:', this.mockDatabase);

        return { 
                nome: data.nome,
                email: data.email,
                message: 'Cadastro realizado com sucesso'
        };
    }

    async signin(data: LoginDto) {
        const user = this.mockDatabase.find(u => u.email === data.email); // substituir por uma consulta real ao banco de dados dps

        if (!user) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const passwordMatches = await bcrypt.compare(data.senha, user.senha); 

        if (!passwordMatches) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const accessToken = await this.jwtService.signAsync({
            //id: user.id, // quando tiver um id no banco de dados, adicionar aqui
            name: user.nome, 
            email: user.email
        }); 

        return {
            acess_token: accessToken, 
            message: 'Login realizado com sucesso'
        };
    }
}
