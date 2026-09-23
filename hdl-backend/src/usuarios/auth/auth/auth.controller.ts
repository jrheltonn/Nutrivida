import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { UsuarioDto } from '../../UsuarioDto.js';
import { AuthService } from './auth.service.js';
import { get } from 'http';
import { LoginDto } from './DTOs/LoginDto.js';


@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {} //  gera uma dependencia, para o controller funcionar ele precisa de uma instancia do service
    
    @Post ('signup')
    async signup(@Body() body : UsuarioDto) {
        return await this.authService.signup(body);
    }


    @Post ('signin')
    async signin(@Body() body : LoginDto){
        return await this.authService.signin(body);
    }

    /*@UseGuards(AuthGuard)
    @Get('protected')
    async protectedRoute(@Request() request) {
        return { message: 'Acesso permitido a rota protegida', user: request.user };
    }*/
}
