import { Controller, Post, Body } from '@nestjs/common';
import { ConsumoService } from './consumo.service.js';
import { CreateConsumoDto } from './dto/create-consumo.dto.js';

@Controller('consumos')
export class ConsumoController {
  constructor(private readonly consumoService: ConsumoService) {}

  @Post()
  create(@Body() createConsumoDto: CreateConsumoDto) {
    return this.consumoService.create(createConsumoDto);
  }

}
