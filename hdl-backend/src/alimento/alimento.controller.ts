import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { AlimentoService } from './alimento.service.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { AuthGuard } from '../auth/auth.guard.js';

//Uma vez implementadas as funções de persistência de dados, as funções abaixo devem ser descomentadas e substituídas, se necessário, pelas novas assinaturas escolhidas para as funções no service.ts.

@Controller('alimento')
export class AlimentoController {
  constructor(private readonly alimentoService: AlimentoService) {}

  @Roles('nutricionista', 'paciente')
  @Get('pagina')
  async findPage(@Query('offset') offset?: string) {
    const parsedOffset = offset === undefined ? 0 : Number(offset);
    if (!Number.isSafeInteger(parsedOffset) || parsedOffset < 0) {
      throw new BadRequestException('O offset deve ser um inteiro não negativo.');
    }

    return this.alimentoService.findPage(parsedOffset);
  }

  @Roles('nutricionista', 'paciente')
  @Get()
  async findAll() {
    return this.alimentoService.findAll();
  }
}
