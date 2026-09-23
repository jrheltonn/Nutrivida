import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthGuard } from './auth.guard.js';
import { CadastroDto } from './DTOs/cadastroDto.js';
import { LoginDto } from './DTOs/LoginDto.js';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {} //  gera uma dependencia, para o controller funcionar ele precisa de uma instancia do service
    
    @Post ('signup')
    async signup(@Body() body : CadastroDto){
        return await this.authService.signup(body);
    }


    @Post ('signin')
    async signin(@Body() body : LoginDto){
        return await this.authService.signin(body);
    }

    @UseGuards(AuthGuard)
    @Get('protected')
    async protectedRoute(@Request() request : any) {
        return  request.user ;
    }

}
