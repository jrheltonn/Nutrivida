import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsArray,
  ArrayMaxSize,
  MinLength,
} from 'class-validator';
import { CreateDiaDietaDto } from './create-diadieta.dto.js';
import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDietaDto {
  @IsString() @IsNotEmpty() @MaxLength(64) nome: string;
  @IsArray()
  @ArrayMaxSize(7)
  @ValidateNested({ each: true })
  @Type(() => CreateDiaDietaDto)
  dias: CreateDiaDietaDto[];
}
