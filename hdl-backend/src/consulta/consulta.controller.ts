import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ConsultaService } from './consulta.service.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@UseGuards(AuthGuard, RolesGuard) // Exige token
@Controller('consulta')
export class ConsultaController {
  constructor(private readonly consultaService: ConsultaService) {}

  @Roles('nutricionista', 'paciente')
  @Post()
  create(@Body() createConsultaDto: CreateConsultaDto) {
    return this.consultaService.create(createConsultaDto);
  }
  @Roles('nutricionista', 'paciente')
  @Get()
  findAll() {
    return this.consultaService.findAll();
  }
  @Roles('nutricionista')
  @Get('nutricionista/:nutricionista')
  findByNutricionista(
    @Param('nutricionista') medico: string,
    @Query('data') data?: string,
  ) {
    return this.consultaService.findByNutricionistaNoDia(medico, data);
  }
  @Roles('nutricionista')
  @Get('medico/:medico/pacientes')
  findPacientes(@Param('nutricionista') medico: string) {
    return this.consultaService.findPacientesDoMedico(medico);
  }
  @Roles('nutricionista')
  @Get('minhas/hoje')
  async minhasConsultasDeHoje(@Req() req: any) {
    const nutricionistaId = req.user.id;

    return this.consultaService.listarConsultasDeHoje(nutricionistaId);
  }
  @Roles('nutricionista', 'paciente')
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.consultaService.findOne(id);
  }
  @Roles('nutricionista', 'paciente')
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateConsultaDto: UpdateConsultaDto,
  ) {
    return this.consultaService.update(id, updateConsultaDto);
  }
  @Roles('nutricionista', 'paciente')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.consultaService.remove(id);
  }
}
