import {
  Body,
  Controller,
  Param,
  Post,
  Patch,
  Get,
  UseGuards,
  Req,
} from '@nestjs/common';
import { GastoEnergeticoService } from './gasto-energetico.service.js';
import { GastoEnergeticoUpdateDto } from './dto/gasto-energetico-update.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { VinculoService } from '../auth/vinculo.service.js';

//nutricionista só acessa pacientes vinculados a ele
@Roles('nutricionista') // Apenas nutricionistas podem aceder a estas rotas
@Controller('calculo')
export class GastoEnergeticoController {
  constructor(
    private readonly gastoEnergeticoService: GastoEnergeticoService,
    private readonly vinculoService: VinculoService,
  ) {}

  @Post('criar/:uuidPaciente')
  async criar(@Param('uuidPaciente') uuidPaciente: string, @Req() req: any) {
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      uuidPaciente,
    );
    return this.gastoEnergeticoService.criar(uuidPaciente);
  }

  @Get('calcular/:uuidPaciente')
  async calcular(@Param('uuidPaciente') uuidPaciente: string, @Req() req: any) {
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      uuidPaciente,
    );
    return this.gastoEnergeticoService.calcular(uuidPaciente);
  }

  

  @Patch('salvar')
  async salvar(@Body() resumo: GastoEnergeticoUpdateDto, @Req() req: any) {
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      resumo.uuid_paciente,
    );
    return this.gastoEnergeticoService.salvar(resumo);
  }
}
