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

    findByNutricionistaNoDia(nutricionista: string, data?: string): Consulta[] {
      const dia = data ? new Date(data) : new Date();

      const inicio = new Date(dia);
      inicio.setUTCHours(0, 0, 0, 0);

      const fim = new Date(dia);
      fim.setUTCHours(23, 59, 59, 999);

      return this.consultas.filter(
        (c) =>
          c.nutricionista?.toLowerCase() === nutricionista.toLowerCase() &&
          c.data &&
          c.data >= inicio &&
          c.data <= fim,
      );
    }

    findPacientesDoMedico(nutricionista: string): string[] {
      const pacientes = this.consultas
        .filter((c) => c.nutricionista?.toLowerCase() === nutricionista.toLowerCase() && c.paciente)
        .map((c) => c.paciente as string);

      return [...new Set(pacientes)];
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
