import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { GastoEnergeticoService } from './gasto-energetico.service.js';
import { GastoEnergeticoResumoDto } from './dto/gasto-energetico-resumo.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';

@UseGuards(AuthGuard, RolesGuard) 
@Roles('nutricionista') // Apenas nutricionistas podem aceder a estas rotas
@Controller('calculo')
export class GastoEnergeticoController {
  constructor(private readonly gastoEnergeticoService: GastoEnergeticoService) {}

    @Post('calcular/:uuidPaciente')
    async calcular(@Param('uuidPaciente') uuidPaciente: string) {
      return this.gastoEnergeticoService.calcular(uuidPaciente);
    }

    @Post('salvar')
    async salvar(@Body() resumo: GastoEnergeticoResumoDto) {
      return this.gastoEnergeticoService.salvar(resumo);
    }

    @Post('calcular-e-salvar/:uuidPaciente')
    async calcularESalvar(@Param('uuidPaciente') uuidPaciente: string) {
      return this.gastoEnergeticoService.calcularESalvar(uuidPaciente);
    }
}
    