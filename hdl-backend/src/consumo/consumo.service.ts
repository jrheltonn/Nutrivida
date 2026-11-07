import { Injectable } from '@nestjs/common';
import { CreateConsumoDto } from './dto/create-consumo.dto.js';
import { UpdateConsumoDto } from './dto/update-consumo.dto.js';

@Injectable()
export class ConsumoService {
  create(createConsumoDto: CreateConsumoDto) {
    return 'This action adds a new consumo';
  }

  findAll() {
    return `This action returns all consumo`;
  }

  findOne(id: number) {
    return `This action returns a #${id} consumo`;
  }

  update(id: number, updateConsumoDto: UpdateConsumoDto) {
    return `This action updates a #${id} consumo`;
  }

  remove(id: number) {
    return `This action removes a #${id} consumo`;
  }
}
