import { Body, Controller, Param, Post, Patch, Get, UseGuards } from '@nestjs/common';
import { GastoEnergeticoService } from './gasto-energetico.service.js';
import { GastoEnergeticoUpdateDto } from './dto/gasto-energetico-update.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';

//@UseGuards(AuthGuard, RolesGuard) 
@Roles('nutricionista') // Apenas nutricionistas podem aceder a estas rotas
@Controller('calculo')
export class GastoEnergeticoController {
  constructor(private readonly gastoEnergeticoService: GastoEnergeticoService) {}

    @Post('criar/:uuidPaciente')
    async criar(@Param('uuidPaciente') uuidPaciente: string){
      return this.gastoEnergeticoService.criar(uuidPaciente);
    }

    @Get('calcular/:uuidPaciente')
    async calcular(@Param('uuidPaciente') uuidPaciente: string) {
      return this.gastoEnergeticoService.calcular(uuidPaciente);
    }

    @Patch('salvar')
    async salvar(@Body() resumo: GastoEnergeticoUpdateDto) {
      return this.gastoEnergeticoService.salvar(resumo);
    }

}
    