import { Module } from '@nestjs/common';
import { AlimentoService } from './alimento.service.js';
import { AlimentoController } from './alimento.controller.js';

@Module({
  controllers: [AlimentoController],
  providers: [AlimentoService],
})
export class AlimentoModule {}
