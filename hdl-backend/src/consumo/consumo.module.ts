import { Module } from '@nestjs/common';
import { ConsumoService } from './consumo.service.js';
import { ConsumoController } from './consumo.controller.js';

@Module({
  controllers: [ConsumoController],
  providers: [ConsumoService],
})
export class ConsumoModule {}
