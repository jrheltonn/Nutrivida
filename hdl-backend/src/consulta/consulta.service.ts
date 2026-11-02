import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { randomUUID } from 'node:crypto';
import { SupabaseService } from '../supabase/supabase.service.js';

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
  constructor(private readonly supabaseService: SupabaseService) {}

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
      throw new NotFoundException(
        `Consulta com o ID ${id} não foi encontrada.`,
      );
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

  async listarConsultasDeHoje(nutricionistaId: string) {
    // Obtém a data atual no fuso horário de Brasília
    const hoje = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
    // Busca as consultas no Supabase
    const { data: consultas, error } = await this.supabaseService
      .getClient()
      .from('consulta')
      .select(
        `
      id_consulta,
      uuid_paciente,
      uuid_nutricionista,
      data_consulta,
      horario_inicio,
      horario_fim,
      local
    `,
      )
      .eq('uuid_nutricionista', nutricionistaId)
      .eq('data_consulta', hoje)
      .order('horario_inicio', { ascending: true });
    if (error) {
      console.error('Erro ao buscar consultas:', error);
      throw error;
    }
    if (!consultas || consultas.length === 0) {
      return [];
    }
    // Recupera os UUIDs dos pacientes
    const idsPacientes = [
      ...new Set(consultas.map((consulta) => consulta.uuid_paciente)),
    ];
    // Busca os nomes na tabela usuario
    const { data: usuarios, error: erroUsuarios } = await this.supabaseService
      .getClient()
      .from('usuario')
      .select('uuid, nome')
      .in('uuid', idsPacientes);
    if (erroUsuarios) {
      console.error('Erro ao buscar nomes:', erroUsuarios);
      throw erroUsuarios;
    }
    // Associa cada UUID ao nome correspondente
    const nomes = new Map(
      (usuarios ?? []).map((usuario) => [usuario.uuid, usuario.nome]),
    );
    // Retorna as consultas com o nome do paciente
    return consultas.map((consulta) => ({
      ...consulta,
      nome_paciente: nomes.get(consulta.uuid_paciente) ?? 'Nome não informado',
    }));
  }

  findPacientesDoMedico(nutricionista: string): string[] {
    const pacientes = this.consultas
      .filter(
        (c) =>
          c.nutricionista?.toLowerCase() === nutricionista.toLowerCase() &&
          c.paciente,
      )
      .map((c) => c.paciente as string);

    return [...new Set(pacientes)];
  }

  update(id: string, updateConsultaDto: UpdateConsultaDto): Consulta {
    const index = this.consultas.findIndex((c) => c.id === id);

    if (index == -1) {
      throw new NotFoundException(
        `A Consulta com ID ${id} não foi encontrada.`,
      );
    }

    this.consultas[index] = {
      ...this.consultas[index],
      ...updateConsultaDto,
      status:
        (updateConsultaDto.status as Consulta['status']) ??
        this.consultas[index].status,
      data: updateConsultaDto.data
        ? new Date(updateConsultaDto.data)
        : this.consultas[index].data,
    };

    return this.consultas[index];
  }

  remove(id: string): void {
    const index = this.consultas.findIndex((c) => c.id === id);

    if (index == -1) {
      throw new NotFoundException(
        `A Consulta com ID ${id} não foi encontrada.`,
      );
    }

    this.consultas.splice(index, 1);
  }
}
