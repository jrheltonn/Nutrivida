import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
} from '@nestjs/common';

import { GastoEnergeticoService } from './gasto-energetico.service.js';
import { GastoEnergeticoDto } from './dto/gasto-energetico.dto.js';
import { GastoEnergeticoUpdateDto } from './dto/gasto-energetico-update.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { VinculoService } from '../auth/vinculo.service.js';

@Roles('nutricionista')
@Controller('calculo')
export class GastoEnergeticoController {
  constructor(
    private readonly gastoEnergeticoService: GastoEnergeticoService,
    private readonly vinculoService: VinculoService,
  ) {}

  @Get('ultimo/:uuidPaciente')
  async buscarUltimo(
    @Param('uuidPaciente', ParseUUIDPipe) uuidPaciente: string,
    @Req() req: any,
  ) {
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      uuidPaciente,
    );
    return {
      registro: await this.gastoEnergeticoService.buscarUltimo(uuidPaciente),
    };
  }

  @Post('calcular/:uuidPaciente')
  async calcular(
    @Param('uuidPaciente', ParseUUIDPipe) uuidPaciente: string,
    @Body() dto: GastoEnergeticoDto,
    @Req() req: any,
  ) {
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      uuidPaciente,
    );

    return this.gastoEnergeticoService.calcular(uuidPaciente, dto);
  }

  @Post('salvar/:uuidPaciente')
  async salvar(
    @Param('uuidPaciente', ParseUUIDPipe) uuidPaciente: string,
    @Body() dto: GastoEnergeticoUpdateDto,
    @Req() req: any,
  ) {
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      uuidPaciente,
    );

    return this.gastoEnergeticoService.salvar(uuidPaciente, dto);
  }
}
