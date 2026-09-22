import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioDto } from '../../UsuarioDto.js';

@Injectable() //diz pro nest que é um providers
export class AuthService {

    private mockDatabase: UsuarioDto[] = [];

    async signup(data: UsuarioDto) {
        const userAlreadyExists = this.mockDatabase.find(u => u.email === data.email); //substituir por uma consulta real ao banco de dados dps

        if (userAlreadyExists) {
            throw new UnauthorizedException('Usuário já cadastrado');
        }
        //adicionar o bcypt para criptografar a senha antes de salvar no banco de dados

        this.mockDatabase.push(data); //salvando na memoria

        console.log('Banco de dados atual:', this.mockDatabase);

        return { nome: data.nome,
                email: data.email,
                message: 'Cadastro realizado com sucesso'
        };
    }

    async signin(data: UsuarioDto) {

        const user = this.mockDatabase.find(u => u.email === data.email); // consulta o usuario no banco de dados
        if (!user || user.senha !== data.senha) {
            throw new UnauthorizedException('Credenciais inválidas');
        }
        console.log({ data });

        return {
            acess_token: 'token_de_acesso_gerado', // gerar um token JWT real dps
            message: 'Login realizado com sucesso' 
        };
    }
}
