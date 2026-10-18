import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { randomUUID } from 'node:crypto';


export interface Consulta {
  id: string;
  paciente?: string;
  nutricionista?: string;
  data?: Date;
  status: string;
}

@Injectable()
export class ConsultaService {

  private consultas: Consulta[] = [];

  create(createConsultaDto: CreateConsultaDto): Consulta {
  const novaConsulta: Consulta = {
    id: randomUUID(),
    paciente: createConsultaDto.paciente,
    nutricionista: createConsultaDto.nutricionista,
    status: createConsultaDto.status,
    data: new Date(createConsultaDto.data),
  };

  this.consultas.push(novaConsulta);
  return novaConsulta;
}

  findAll(): Consulta[] {
    return this.consultas;
  }

  findOne(id: string): Consulta {
      const consulta = this.consultas.find((c) => c.id === id);

      if (!consulta) {
        throw new NotFoundException(`Consulta com o ID ${id} não foi encontrada.`);
      }

      return consulta;
    }

  update(id: string, updateConsultaDto: UpdateConsultaDto): Consulta {
    const index = this.consultas.findIndex((c) => c.id === id);

    if(index == -1) {
      throw new NotFoundException(`A Consulta com ID ${id} não foi encontrada.`);
    }

    this.consultas[index] = {
      ...this.consultas[index],
      ...updateConsultaDto,
      status: (updateConsultaDto.status as Consulta['status']) ?? this.consultas[index].status,
      data: updateConsultaDto.data
        ? new Date(updateConsultaDto.data)
        : this.consultas[index].data,
    };

    return this.consultas[index];
  }

  remove(id: string): void {
    const index = this.consultas.findIndex((c) => c.id === id);

    if(index == -1) {
      throw new NotFoundException(`A Consulta com ID ${id} não foi encontrada.`);
    }

    this.consultas.splice(index, 1);
  }
}
