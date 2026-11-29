import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Patch,
  Post,
  Request,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './DTOs/LoginDto.js';
import { CadastroNutricionistaDto } from './DTOs/cadastroNutriDto.js';
import { CadastroPacienteDto } from './DTOs/cadastroPacienteDTO.js';
import { Roles } from './decorators/roles.decorator.js';
import { IsPublic } from './decorators/public.decorator.js';
import { UpdatePacienteDto } from './DTOs/updatePacienteDto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Utiliza o token atual para devolver a sessão sem necessitar de senha.
  @Roles('nutricionista', 'paciente')
  @Get('me')
  async obterSessaoAtual(@Request() req: any) {
    return await this.authService.getSession(req.user.id);
  }

  @IsPublic()
  @Post('signup/nutricionista')
  async signupNutri(@Body() body: CadastroNutricionistaDto) {
    return await this.authService.signupNutri(body);
  }

  @IsPublic()
  @Post('signin/nutricionista')
  async signin(@Body() body: LoginDto) {
    return await this.authService.signin(body);
  }

  @IsPublic()
  @Post('signin/paciente')
  async signinPaciente(@Body() body: LoginDto) {
    return await this.authService.signin(body);
  }

  @Roles('paciente')
  @Patch('primeiro-acesso')
  async primeiroAcessoPaciente(
    @Body('senha') senha: string,
    @Request() req: any,
  ) {
    if (!senha || typeof senha !== 'string') {
      throw new BadRequestException('Senha inválida.');
    }

    return await this.authService.primeiroAcessoPaciente(
      senha,
      await this.obterSessaoAtual(req),
    );
  }

  // Apenas o nutricionista autenticado pode cadastrar pacientes.
  @Roles('nutricionista')
  @Post('signup/paciente')
  async signupPaciente(@Body() body: CadastroPacienteDto, @Request() req: any) {
    return await this.authService.signupPaciente(body, req.user.id);
  }

  @Roles('nutricionista', 'paciente')
  @Get('protected')
  async protectedRoute(@Request() req: any) {
    return req.user;
  }

  // Troca o refresh token antigo por um novo par de tokens.
  @IsPublic()
  @Post('refresh')
  async renovarAcesso(@Body('refresh_token') refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token não fornecido');
    }
    return await this.authService.renovarToken(refreshToken);
  }
}