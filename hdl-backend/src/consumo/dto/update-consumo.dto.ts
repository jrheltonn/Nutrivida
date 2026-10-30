import { PartialType } from '@nestjs/mapped-types';
import { CreateConsumoDto } from './create-consumo.dto.js';

export class UpdateConsumoDto extends PartialType(CreateConsumoDto) {}
