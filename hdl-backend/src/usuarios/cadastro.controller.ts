import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';

import { AuthService } from '../auth/auth.service.js';
import { CadastroNutricionistaDto } from '../auth/DTOs/cadastroNutriDto.js';
import { CRUDUsuario } from './crud-usuarios.service.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { IsPublic } from '../auth/decorators/public.decorator.js';
import { VinculoService } from '../auth/vinculo.service.js';
import type { UsuarioAutenticado } from '../auth/auth.types.js';
// controller que roteia as paginas relacionadas a cadastro
// para testar o cadastro, entre em http://localhost:3000/cadastro/usuario

// TODO: pesquisar se existe uma maneira de fazer com que a url do botao seja a da pagina atual, e nao a da pagina que ele envia

@Controller('cadastro')
export class CadastroController {
  constructor(
    private readonly authService: AuthService,
    private readonly crudUsuario: CRUDUsuario,
    private readonly vinculoService: VinculoService,
  ) {}

  @IsPublic()
  @Post('nutricionista')
  async cadastroNutricionista(@Body() formData: CadastroNutricionistaDto) {
    const resultadoBase = await this.authService.signupNutri(formData);

    return {
      message: 'Cadastro de nutricionista efetuado com sucesso!',
      base: resultadoBase,
    };
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('nutricionista')
  @Get('meus-pacientes')
  async meusPacientes(@Req() req: { user: UsuarioAutenticado }) {
    return this.crudUsuario.listarMeusPacientes(req.user.id);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('paciente')
  @Get('me/metas')
  async minhasMetas(@Req() req: { user: UsuarioAutenticado }) {
    return this.crudUsuario.buscarMetasPaciente(req.user.id);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles('paciente')
  @Get('me/medicoes')
  async minhasMedicoes(@Req() req: { user: UsuarioAutenticado }) {
    return this.crudUsuario.listarMedicoesPaciente(req.user.id);
  }

  @UseGuards(AuthGuard, RolesGuard)
@Roles('paciente')
@Post('me/medicoes')
async criarMinhaMedicao(
  @Req() req: { user: UsuarioAutenticado },
  @Body() body: { data_medicao: string; peso_kg: number; altura_cm?: number; cintura_cm?: number; quadril_cm?: number },
) {
  return this.crudUsuario.criarMedicaoPaciente(req.user.id, body);
}

@UseGuards(AuthGuard, RolesGuard)
@Roles('nutricionista')
@Get('pacientes/:uuid/medicoes')
async medicoesDoPaciente(
  @Req() req: { user: UsuarioAutenticado },
  @Param('uuid') uuid: string,
) {
  await this.vinculoService.garantirNutricionistaDoPaciente(req.user, uuid);
  return this.crudUsuario.listarMedicoesPaciente(uuid);
}

@UseGuards(AuthGuard, RolesGuard)
@Roles('nutricionista')
@Post('pacientes/:uuid/medicoes')
async criarMedicaoDoPaciente(
  @Req() req: { user: UsuarioAutenticado },
  @Param('uuid') uuid: string,
  @Body() body: { data_medicao: string; peso_kg: number; altura_cm?: number; cintura_cm?: number; quadril_cm?: number },
) {
  await this.vinculoService.garantirNutricionistaDoPaciente(req.user, uuid);
  return this.crudUsuario.criarMedicaoPaciente(uuid, body);
}

  /*constructor(private usuarioBuilder: UsuarioBuilderCadastro) {} // aqui, o nest instancia UsuarioBuilderCadastro em usuarioBuilder
    // isso eh essencial pois permite que o nest administre a injecao de dependencia corretamente

    @Post('nutricionista')
    @Render('teste_cadastro_nutri')
    async getUsuarioCadastro(@Body() formData:UsuarioDto){ // o dto contem apenas email, nome e senha. O resto serah definido via app, por meio de metodos de edicao
        this.usuarioBuilder.buildUsuario(formData); 
    }

    @Post('fim_cadastro')
    getNutricionistaCadastro(@Body() crn: string) {
        this.usuarioBuilder.buildNutricionista(crn);
        const usuario = this.usuarioBuilder.getUsuario();

        console.log('Nome: %s\n', usuario.nome); // teste para avaliar a criacao do usuario
        console.log('Email: %s\n', usuario.email);
        console.log('UUID: %s\n', usuario.uuid);
        console.log('CRN: %s\n', usuario.perfilNutricionista.crn);
        return 'Cadastro efetuado com sucesso!';
    }
    // por outro lado, tenho que fazer um controlador para login e salvar a instancia do builder para injetar nas funcoes*/
}
