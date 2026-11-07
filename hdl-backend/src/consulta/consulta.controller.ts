import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, ForbiddenException, Req } from '@nestjs/common';
import { ConsultaService } from './consulta.service.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UsuarioAutenticado } from '../auth/auth.types.js';
import { VinculoService } from '../auth/vinculo.service.js';
import { Consulta } from './entities/consulta.entity.js';

@Controller('consulta')
export class ConsultaController {
    constructor(
    private readonly consultaService: ConsultaService,
    private readonly vinculoService: VinculoService,
  ) {}

  private ehParticipante(user: UsuarioAutenticado, consulta: { paciente?: string; nutricionista?: string }): boolean {
    return consulta.paciente === user.id || consulta.nutricionista === user.id;
  }

  private garantirParticipante(user: UsuarioAutenticado, consulta: Consulta): void {
    if (!this.ehParticipante(user, consulta)) {
      throw new ForbiddenException('Você não tem acesso a esta consulta');
    }
  }

  @Roles('nutricionista', 'paciente')
  @Post()
  async create(@Body() createConsultaDto: CreateConsultaDto, @Req() req: any) {
    const user: UsuarioAutenticado = req.user;

    if (!this.ehParticipante(user, createConsultaDto)) {
      throw new ForbiddenException('Você só pode criar consultas em que participa');
    }
    const vinculado = await this.vinculoService.nutricionistaAtendePaciente(
      createConsultaDto.nutricionista,
      createConsultaDto.paciente,
    );
    if (!vinculado) {
      throw new ForbiddenException('O paciente não está vinculado a este nutricionista');
    }

    return this.consultaService.create(createConsultaDto);
  }

  @Roles('nutricionista', 'paciente')
  @Get()
  findAll(@Req() req: any) {
    const user: UsuarioAutenticado = req.user;
    return this.consultaService.findAll().filter((c) => this.ehParticipante(user, c));
  }

  @Roles('nutricionista')
  @Get('nutricionista/:nutricionista')
  findByNutricionista(@Param('nutricionista') nutricionista: string, @Req() req: any, @Query('data') data?: string,) {
    if (nutricionista !== req.user.id) {
      throw new ForbiddenException('Você só pode consultar a sua própria agenda');
    }
    return this.consultaService.findByNutricionistaNoDia(nutricionista, data);
  }

  @Roles('nutricionista')
  @Get('medico/:medico/pacientes')
  findPacientes(@Param('medico') medico: string, @Req() req: any) {
    if (medico !== req.user.id) {
      throw new ForbiddenException('Você só pode listar os seus próprios pacientes');
    }
    return this.consultaService.findPacientesDoMedico(medico);
  }

  @Roles('nutricionista', 'paciente')
  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any) {
    const consulta = this.consultaService.findOne(id);
    this.garantirParticipante(req.user, consulta);
    return consulta;
  }

  @Roles('nutricionista', 'paciente')
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateConsultaDto: UpdateConsultaDto, @Req() req: any) {
    const consulta = this.consultaService.findOne(id);
    this.garantirParticipante(req.user, consulta);

    if ((updateConsultaDto.paciente !== undefined && updateConsultaDto.paciente !== consulta.paciente) || (updateConsultaDto.nutricionista !== undefined && updateConsultaDto.nutricionista !== consulta.nutricionista)) {
      throw new ForbiddenException('Não é permitido alterar paciente ou nutricionista da consulta');
    }

    return this.consultaService.update(id, updateConsultaDto);
  }



  @Roles('nutricionista', 'paciente')
  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: any) {
    const consulta = this.consultaService.findOne(id);
    this.garantirParticipante(req.user, consulta);
    return this.consultaService.remove(id);
  }
}
