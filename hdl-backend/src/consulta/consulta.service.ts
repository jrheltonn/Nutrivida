import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';


export interface Consulta {
  id: string;
  paciente?: string;
  medico?: string;
  data?: Date;
  status: 'agendada' | 'cancelada' | 'concluida';
}

@Injectable()
export class ConsultaService {

  private consultas: Consulta[] = [];

  create(createConsultaDto: CreateConsultaDto) {

    const novaConsulta: Consulta = {
    id: Date.now().toString(),
    ...createConsultaDto,
    status: 'agendada',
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
