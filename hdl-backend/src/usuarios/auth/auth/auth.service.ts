import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioDto } from '../../UsuarioDto.js';
import { LoginDto } from './DTOs/LoginDto.js';
// import * as bcrypt from 'bcryptjs';

@Injectable() //diz pro nest que é um providers
export class AuthService {
    //definir o construtor com jwtService dps
    private mockDatabase: UsuarioDto[] = [];

    async signup(data: UsuarioDto) {
        const userAlreadyExists = this.mockDatabase.find(u => u.email === data.email); //substituir por uma consulta real ao banco de dados dps

        if (userAlreadyExists) {
            throw new UnauthorizedException('Usuário já cadastrado');
        }
        //adicionar o bcypt para criptografar a senha antes de salvar no banco de dados
       // const hashedPassword = await bcrypt.hash(data.senha, 10);  -> //substituir por uma chamada real ao bcrypt dps
        this.mockDatabase.push(data); //salvando na memoria

        console.log('Banco de dados atual:', this.mockDatabase);

        return { nome: data.nome,
                email: data.email,
                message: 'Cadastro realizado com sucesso'
        };
    }

    async signin(data: LoginDto) {
        const user = this.mockDatabase.find(u => u.email === data.email); // substituir por uma consulta real ao banco de dados dps
        if (!user) {
            throw new UnauthorizedException('Credenciais inválidas');
        }
        const passwordMatches = user.senha === data.senha; // substituir por uma chamada real ao bcrypt dps
        //const passwordMatches = await bcrypt.compare(data.senha, user.senha); // substituir por uma chamada real ao bcrypt dps
        if (!passwordMatches) {
            throw new UnauthorizedException('Credenciais inválidas');
        }
        //gerar o token JWT dps, por enquanto, apenas retornando uma mensagem de sucesso
        //const accessToken = await this.jwtService.signAsync({
        //  email: user.email
        //   name: user.nome
        //  }); 
        return {
            //return { acess_token: accessToken, message: 'Login realizado com sucesso' };
            acessoToken: 'token_de_acesso_gerado', // gerar um token JWT real dps
            message: 'Login realizado com sucesso' 
        };
    }
}
