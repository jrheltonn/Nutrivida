import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';


export interface Consulta {
  id_consulta: string;
  data_consulta?: string;
  horario_inicio?: string;
  horario_fim?: string;
  local?: string;
  uuid_paciente?: string;
  uuid_nutricionista?: string;
  id_responsavel?: number;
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
      id_consulta: randomUUID(),
      data_consulta: createConsultaDto.data_consulta,
      horario_inicio: createConsultaDto.horario_inicio,
      horario_fim: createConsultaDto.horario_fim,
      local: createConsultaDto.local,
      uuid_paciente: createConsultaDto.uuid_paciente,
      uuid_nutricionista: createConsultaDto.uuid_nutricionista,
      id_responsavel: createConsultaDto.id_responsavel,
    };

    const { data: data_consulta, error } = await this.supabase
      .from('consulta')
      .insert([createConsultaDto])
      .select()
      .single();

    if (error) {
      throw new Error(`Erro ao criar consulta: ${error.message}`);
    }

    return data_consulta;
  }

  async findAll(): Promise<Consulta[]> {
    const { data, error } = await this.supabase
    .from('consulta')
    .select('*');

    if (error) {
      throw new Error(`Erro ao buscar consultas: ${error.message}`);
    }

  return data || [];
  }

    async findOne(id: string): Promise<Consulta> {

      const idFormatado = !isNaN(Number(id)) ? Number(id) : id;
      const { data: data_consulta, error } = await this.supabase
        .from('consulta')
        .select('*')
        .eq('id_consulta', idFormatado)
        .single();

      if (error || !data_consulta) {
        throw new NotFoundException(`Consulta com o ID ${id} não foi encontrada.`);
      }

      return data_consulta;
    }

    async findByNutricionistaNoDia(uuidNutricionista: string, dataConsulta?: string, ): Promise<Consulta[]> {
    let query = this.supabase
      .from('consulta')
      .select('*')
      .eq('uuid_nutricionista', uuidNutricionista);

    if (dataConsulta) {
      query = query.eq('data_consulta', dataConsulta);
    }

    const { data, error } = await query;

    if (error) {
      throw new Error(`Erro ao buscar consultas por nutricionista: ${error.message}`);
    }

    return data || [];
  }

    async findPacientesDoMedico(uuidNutricionista: string): Promise<string[]> {
      const { data, error } = await this.supabase
      .from('consulta')
      .select('uuid_paciente') 
      .eq('uuid_nutricionista', uuidNutricionista)
      .not('uuid_paciente', 'is', null);

    if (error) {
      throw new Error(`Erro ao buscar pacientes do médico: ${error.message}`);
    }

      const pacientes = data.map((c) => c.uuid_paciente as string);
      
      return [...new Set(pacientes)];
    }

  async update(id: string, updateConsultaDto: UpdateConsultaDto): Promise<Consulta> {
    const idFormatado = !isNaN(Number(id)) ? Number(id) : id;

    const { id_consulta, ...dadosParaAtualizar } = updateConsultaDto as any;

    const { data, error } = await this.supabase
      .from('consulta')
      .update(dadosParaAtualizar)
      .eq('id_consulta', idFormatado)
      .select()
      .maybeSingle();

    if (error) {
      throw new BadRequestException(`Erro no Supabase: ${error.message}`);
    }

    if (!data) {
      throw new NotFoundException(`A Consulta com ID ${id} não foi encontrada.`);
    }

    return data;
  }

  async remove(id: string): Promise<void> {
    const idFormatado = !isNaN(Number(id)) ? Number(id) : id;
    const { data, error } = await this.supabase
      .from('consulta')
      .delete()
      .eq('id_consulta', idFormatado)
      .select();
    if (error || !data || data.length === 0) {
      throw new NotFoundException(`A Consulta com ID ${id} não foi encontrada.`);
    }
  }
}
