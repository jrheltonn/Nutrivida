import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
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
    private supabase: SupabaseClient;

    constructor() {
      this.supabase = createClient(
      process.env.SUPABASE_URL as string,
      process.env.SUPABASE_KEY as string,
    );
    }
  
  async create(createConsultaDto: CreateConsultaDto): Promise<Consulta> {
    const novaConsulta = {
      id: randomUUID(),
      ...createConsultaDto,
      data: new Date(createConsultaDto.data),
    };

    const { data, error } = await this.supabase
      .from('consultas')
      .insert([novaConsulta])
      .select()
      .single();

    if (error) {
      throw new Error(`Erro ao criar consulta: ${error.message}`);
    }

    return data;
  }

  async findAll(): Promise<Consulta[]> {
    const { data, error } = await this.supabase
    .from('consultas')
    .select('*');

    if (error) {
      throw new Error(`Erro ao buscar consultas: ${error.message}`);
    }

  return data || [];
  }

    async findOne(id: string): Promise<Consulta[]> {
          const { data, error } = await this.supabase
        .from('consultas')
        .select('*')
        .eq('id', id) 
        .single();
      if (error || !data) {
        throw new NotFoundException(`Consulta com o ID ${id} não foi encontrada.`);
      }

      return data;
    }

    async findByNutricionistaNoDia(nutricionista: string, data?: string): Promise<Consulta[]> {
      const dia = data ? new Date(data) : new Date();

      const inicio = new Date(dia);
      inicio.setUTCHours(0, 0, 0, 0);

      const fim = new Date(dia);
      fim.setUTCHours(23, 59, 59, 999);

      const { data: consultas, error } = await this.supabase
        .from('consultas')
        .select('*')

        .ilike('nutricionista', nutricionista)

        .gte('data', inicio.toISOString())

        .lte('data', fim.toISOString());

      if (error) {
        throw new Error(`Erro ao buscar consultas por nutricionista: ${error.message}`);
      }

      return consultas || []
    }

    async findPacientesDoMedico(nutricionista: string): Promise<string[]> {
      const { data, error } = await this.supabase
        .from('consultas')
        .select('paciente') 
        .ilike('nutricionista', nutricionista)
        .not('paciente', 'is', null);

      if (error) {
        throw new Error(`Erro ao buscar pacientes do médico: ${error.message}`);
      }

      const pacientes = data.map((c) => c.paciente as string);
      
      return [...new Set(pacientes)];
    }

  async update(id: string, updateConsultaDto: UpdateConsultaDto): Promise<Consulta> {
    const dadosAtualizados = {
      ...updateConsultaDto,
      ...(updateConsultaDto.data && { data: new Date(updateConsultaDto.data) }),
    };


    const { data, error } = await this.supabase
      .from('consultas')
      .update(dadosAtualizados)
      .eq('id', id)
      .select()
      .single(); 


    if (error || !data) {
      throw new NotFoundException(`A Consulta com ID ${id} não foi encontrada.`);
    }

    return data;
  }

  async remove(id: string): Promise<void> {
    const { data, error } = await this.supabase
      .from('consultas')
      .delete()
      .eq('id', id)
      .select();
    if (error || !data || data.length === 0) {
      throw new NotFoundException(`A Consulta com ID ${id} não foi encontrada.`);
    }
  }
}
