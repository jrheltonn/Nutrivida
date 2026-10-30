import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { AlimentoService } from './alimento.service.js';
import { CreateAlimentoDto } from './dto/create-alimento.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';

//Uma vez implementadas as funções de persistência de dados, as funções abaixo devem ser descomentadas e substituídas, se necessário, pelas novas assinaturas escolhidas para as funções no service.ts.

@Controller('alimento')
export class AlimentoController {
  constructor(private readonly alimentoService: AlimentoService) {}

  @Get()
  async findAll() {
    return this.alimentoService.findAll();
  }
}
