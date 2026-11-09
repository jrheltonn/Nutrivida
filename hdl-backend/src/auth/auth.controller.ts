import { Body, Controller, Get, Post, Request, UnauthorizedException, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthGuard } from './auth.guard.js';
import { LoginDto } from './DTOs/LoginDto.js';
import { CadastroNutricionistaDto } from './DTOs/cadastroNutriDto.js';
import { Sessao } from '../usuarios/entities/sessao.entity.js';
import { CadastroPacienteDto } from './DTOs/cadastroPacienteDTO.js';
import { Roles } from './decorators/roles.decorator.js';
import { IsPublic } from './decorators/public.decorator.js';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {} //  gera uma dependencia, para o controller funcionar ele precisa de uma instancia do service

    sessao_atual : Sessao;
    // Utiliza o token atual para devolver a sessão sem necessitar de senha
    @Roles('nutricionista', 'paciente')
    @Get('me')
    async obterSessaoAtual(@Request() req: any) {
        return await this.authService.getSession(req.user.id);
    }
    
    @IsPublic()
    @Post ('signup/nutricionista')
    async signupNutri(@Body() body : CadastroNutricionistaDto){
        return await this.authService.signupNutri(body);
    }

    @Roles('nutricionista') // apenas nutricionista cadastra paciente
    @Post ('signup/paciente')
    async signupPaciente(@Body() body: CadastroPacienteDto) {
        return await this.authService.signupPaciente(body, this.sessao_atual.user.uuid)
    }

    @IsPublic()
    @Post ('signin/nutricionista')
    async signin(@Body() body : LoginDto){
        this.sessao_atual = await this.authService.signin(body);
    }

    @Roles('paciente')
    @Post ('signin/paciente/atualizaSenha')
    async atualizaSenha(@Body() body: string) {
        await this.authService.primeiroAcessoPaciente(body, this.sessao_atual.user);
    }

    @Roles('nutricionista', 'paciente')
    @Get('protected')
    async protectedRoute(@Request() request : any) {
        return request.user ;
    }

    // Troca o refresh_token antigo por um novo par de tokens
    @IsPublic()
    @Post('refresh')
    async renovarAcesso(@Body('refresh_token') refreshToken: string) {
        if (!refreshToken) {
            throw new UnauthorizedException('Refresh token não fornecido');
        }
        return await this.authService.renovarToken(refreshToken);
    }
}
