import { Body, Controller, Get, Post, Request, UnauthorizedException, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthGuard } from './auth.guard.js';
import { CadastroDto } from './DTOs/cadastroDto.js';
import { CadastroPacienteDto } from './DTOs/cadastroPacienteDto.js';
import { LoginDto } from './DTOs/LoginDto.js';
import { CadastroNutricionistaDto } from './DTOs/cadastroNutriDto.js';
import { RolesGuard } from './roles.guard.js';
import { Roles } from './decorators/roles.decorator.js';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {} //  gera uma dependencia, para o controller funcionar ele precisa de uma instancia do service

    // Utiliza o token atual para devolver a sessão sem necessitar de senha
    @UseGuards(AuthGuard)
    @Get('me')
    async obterSessaoAtual(@Request() req: any) {
        return await this.authService.getSession(req.user.id);
    }
    
    @Post ('signup/nutricionista')
    async signup(@Body() body : CadastroNutricionistaDto){
        return await this.authService.signupNutri(body);
    }

    @Post ('signin/nutricionista')
    async signin(@Body() body : LoginDto){
        return await this.authService.signin(body);
    }

    @UseGuards(AuthGuard)
    @Get('protected')
    async protectedRoute(@Request() request : any) {
        return  request.user ;
    }

    // Troca o refresh_token antigo por um novo par de tokens
    @Post('refresh')
    async renovarAcesso(@Body('refresh_token') refreshToken: string) {
        if (!refreshToken) {
            throw new UnauthorizedException('Refresh token não fornecido');
        }
        return await this.authService.renovarToken(refreshToken);
    }

    @UseGuards(AuthGuard, RolesGuard)
    @Roles('nutricionista')
    @Post('signup/paciente')
    async signupPaciente(@Body() body: CadastroPacienteDto, @Request() req: any) {
        return await this.authService.signupPaciente(body, req.user.id);
    }
}
