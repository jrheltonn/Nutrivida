import { Body, Controller, Param, Post } from '@nestjs/common';
import { GastoEnergeticoService } from './gasto-energetico.service.js';
import { GastoEnergeticoResumoDto } from './dto/gasto-energetico-resumo.dto.js';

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
    