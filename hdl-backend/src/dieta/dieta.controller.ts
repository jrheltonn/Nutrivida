import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { DietaService } from './dieta.service.js';
import { CreateDietaDto } from './dto/create-dieta.dto.js';
import { Dieta } from './entities/dieta.entity.js';
import { UpdateDietaDto } from './dto/update-dieta.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { VinculoService } from '../auth/vinculo.service.js';

@Controller('dietas')
export class DietaController {
  constructor(
    private readonly dietaService: DietaService,
    private readonly vinculoService: VinculoService,
  ) {}

  @Roles('nutricionista')
  @Post('paciente/:pacienteId')
  async create(
    @Param('pacienteId') pacienteId: string,
    @Body() dto: CreateDietaDto,
    @Req() req: any,
  ): Promise<Dieta> {
    const nutricionistaId = req.user.id;
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      pacienteId,
    );
    return await this.dietaService.create(dto, pacienteId, nutricionistaId);
  }

  @Roles('nutricionista', 'paciente')
  @Get(':id')
  async findById(@Param('id') id: string, @Req() req: any): Promise<Dieta> {
    const dieta = await this.dietaService.findById(id);
    if (dieta === null) throw new NotFoundException('Dieta não encontrada.');
    await this.vinculoService.garantirAcessoAoPaciente(
      req.user,
      dieta.uuid_paciente,
    );
    return dieta;
  }

  @Roles('nutricionista', 'paciente')
  @Get('paciente/:pacienteId')
  async findAll(
    @Param('pacienteId') pacienteId: string,
    @Req() req: any,
  ): Promise<Dieta[]> {
    await this.vinculoService.garantirAcessoAoPaciente(req.user, pacienteId);
    return this.dietaService.findAll(pacienteId);
  }

  @Roles('nutricionista')
  @Patch(':id/metadados')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateDietaDto,
    @Req() req: any,
  ): Promise<Dieta> {
    const dieta = await this.dietaService.findById(id);
    if (dieta === null) throw new NotFoundException('Dieta não encontrada.');
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      dieta.uuid_paciente,
    );

    const novaDieta = await this.dietaService.updateMetadados(id, {
      nome: dto.nome,
      descricao: dto.descricao,
    });
    if (novaDieta === null)
      throw new NotFoundException('Dieta não encontrada.');
    return novaDieta;
  }

  @Roles('nutricionista')
  @Patch(':id')
  async patchConteudo(
    @Param('id') id: string,
    @Body() dto: CreateDietaDto,
    @Req() req: any,
  ): Promise<Dieta> {
    const dieta = await this.dietaService.findById(id);
    if (dieta === null) throw new NotFoundException('Dieta não encontrada.');
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      dieta.uuid_paciente,
    );

    const novaDieta = await this.dietaService.replace(id, dto);
    if (novaDieta === null)
      throw new NotFoundException('Dieta não encontrada.');
    return novaDieta;
  }

  @Roles('nutricionista')
  @Put(':id')
  async replace(
    @Param('id') id: string,
    @Body() dto: CreateDietaDto,
    @Req() req: any,
  ): Promise<Dieta> {
    const dieta = await this.dietaService.findById(id);
    if (dieta === null) throw new NotFoundException('Dieta não encontrada.');
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      dieta.uuid_paciente,
    );

    const novaDieta = await this.dietaService.replace(id, dto);
    if (novaDieta === null)
      throw new NotFoundException('Dieta não encontrada.');
    return novaDieta;
  }
  @Roles('nutricionista')
  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: any): Promise<void> {
    const dieta = await this.dietaService.findById(id);
    if (dieta === null) throw new NotFoundException('Dieta não encontrada.');
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      dieta.uuid_paciente,
    );

    await this.dietaService.remove(id);
  }
}
