import {
  Controller,
  BadRequestException,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ForbiddenException,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ConsultaService, type Consulta } from './consulta.service.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UsuarioAutenticado } from '../auth/auth.types.js';
import { VinculoService } from '../auth/vinculo.service.js';

function obterHojeEmBrasilia(): string {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const obter = (tipo: string) =>
    partes.find((parte) => parte.type === tipo)?.value;
  return `${obter('year')}-${obter('month')}-${obter('day')}`;
}

function validarDataNaoAnteriorAHoje(
  dataConsulta: string,
  dataExistente?: string,
): void {
  const novaData = dataConsulta.slice(0, 10);
  const dataAtual = dataExistente?.slice(0, 10);
  if (novaData < obterHojeEmBrasilia() && novaData !== dataAtual) {
    throw new BadRequestException(
      'Não é possível agendar ou alterar uma consulta para uma data anterior a hoje.',
    );
  }
}

@UseGuards(AuthGuard, RolesGuard)
@Controller('consulta')
export class ConsultaController {
  constructor(
    private readonly consultaService: ConsultaService,
    private readonly vinculoService: VinculoService,
  ) {}

  private ehParticipante(
    user: UsuarioAutenticado,
    consulta: { uuid_paciente?: string; uuid_nutricionista?: string },
  ): boolean {
    return (
      consulta.uuid_paciente === user.id ||
      consulta.uuid_nutricionista === user.id
    );
  }

  private garantirParticipante(
    user: UsuarioAutenticado,
    consulta: Consulta,
  ): void {
    if (!this.ehParticipante(user, consulta)) {
      throw new ForbiddenException('Você não tem acesso a esta consulta');
    }
  }

  @Roles('paciente')
  @Get('proxima')
  proximaConsulta(@Req() req: any){
    const user: UsuarioAutenticado = req.user;
    return this.consultaService.findProximaConsulta(user.id)
  }
  @Roles('nutricionista', 'paciente')
  @Post()
  async create(@Body() dto: CreateConsultaDto, @Req() req: any) {
    const user: UsuarioAutenticado = req.user;

    if (!this.ehParticipante(user, dto)) {
      throw new ForbiddenException(
        'Você só pode criar consultas em que participa',
      );
    }

    validarDataNaoAnteriorAHoje(dto.data_consulta);

    const vinculado = await this.vinculoService.nutricionistaAtendePaciente(
      dto.uuid_nutricionista,
      dto.uuid_paciente,
    );

    if (!vinculado) {
      throw new ForbiddenException(
        'O paciente não está vinculado a este nutricionista',
      );
    }

    return this.consultaService.create(dto);
  }

  @Roles('nutricionista', 'paciente')
  @Get()
  async findAll(@Req() req: any) {
    const user: UsuarioAutenticado = req.user;
    const consultas = await this.consultaService.findAll();
    return consultas.filter((consulta) => this.ehParticipante(user, consulta));
  }

  // Deve ficar antes da rota dinâmica @Get(':id').
  @Roles('nutricionista')
  @Get('minhas/hoje')
  minhasConsultasDeHoje(@Req() req: any) {
    const user: UsuarioAutenticado = req.user;
    return this.consultaService.listarConsultasDeHoje(user.id);
  }

  @Roles('nutricionista')
  @Get('nutricionista/:nutricionista')
  findByNutricionista(
    @Param('nutricionista') nutricionistaId: string,
    @Req() req: any,
    @Query('data') data?: string,
  ) {
    const user: UsuarioAutenticado = req.user;
    if (nutricionistaId !== user.id) {
      throw new ForbiddenException(
        'Você não pode consultar a agenda de outro nutricionista',
      );
    }
    return this.consultaService.findByNutricionistaNoDia(nutricionistaId, data);
  }

  @Roles('nutricionista')
  @Get('nutricionista/:nutricionista/pacientes')
  findPacientes(
    @Param('nutricionista') nutricionistaId: string,
    @Req() req: any,
  ) {
    const user: UsuarioAutenticado = req.user;
    if (nutricionistaId !== user.id) {
      throw new ForbiddenException(
        'Você não pode consultar pacientes de outro nutricionista',
      );
    }
    return this.consultaService.findPacientesDoMedico(nutricionistaId);
  }

  @Roles('nutricionista', 'paciente')
  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: any) {
    const consulta = await this.consultaService.findOne(id);
    this.garantirParticipante(req.user, consulta);
    return consulta;
  }

  @Roles('nutricionista', 'paciente')
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateConsultaDto,
    @Req() req: any,
  ) {
    const consulta = await this.consultaService.findOne(id);
    this.garantirParticipante(req.user, consulta);

    if (dto.data_consulta)
      validarDataNaoAnteriorAHoje(dto.data_consulta, consulta.data_consulta);

    if (
      (dto.uuid_paciente !== undefined &&
        dto.uuid_paciente !== consulta.uuid_paciente) ||
      (dto.uuid_nutricionista !== undefined &&
        dto.uuid_nutricionista !== consulta.uuid_nutricionista)
    ) {
      throw new ForbiddenException(
        'Não é permitido alterar paciente ou nutricionista da consulta',
      );
    }

    return this.consultaService.update(id, dto);
  }

  @Roles('nutricionista', 'paciente')
  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: any) {
    const consulta = await this.consultaService.findOne(id);
    this.garantirParticipante(req.user, consulta);
    return this.consultaService.remove(id);
  }
  
}
