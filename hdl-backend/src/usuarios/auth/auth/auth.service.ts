import { Injectable } from '@nestjs/common';
import { UsuarioDto } from '../../UsuarioDto.js';

@Injectable() //diz pro nest que é um providers
export class AuthService {
    async signup(data: UsuarioDto) {
        console.log({ data });
        return 'signup';
    }

    async signin(data: UsuarioDto) {
        console.log({ data });
        return 'signin';
    }
    
}
