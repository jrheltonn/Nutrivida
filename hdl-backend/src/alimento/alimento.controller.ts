import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AlimentoService } from './alimento.service.js';
import { CreateAlimentoDto } from './dto/create-alimento.dto.js';

//Uma vez implementadas as funções de persistência de dados, as funções abaixo devem ser descomentadas e substituídas, se necessário, pelas novas assinaturas escolhidas para as funções no service.ts.


@Controller('alimento')
export class AlimentoController {
  constructor(private readonly alimentoService: AlimentoService) {}

  /*
  @Get()
  async findAll() {
    return this.alimentoService.findAll();
  }

  @Get('search')
  async search(@Query('descricao') descricao: string) {
    return this.alimentoService.search(descricao);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.alimentoService.findOne(+id);
  }
  */
}
