import { Injectable } from '@nestjs/common';
import { CreateAlimentoDto } from './dto/create-alimento.dto.js';
import { Alimento } from './entities/alimento.entity.js';
import { SupabaseService } from '../supabase/supabase.service.js';

@Injectable()
export class AlimentoService {
  private readonly tamanhoPagina = 30;

  constructor(private readonly supabaseService: SupabaseService) {}
  private alimentos: CreateAlimentoDto[] = [];

  async findAll(): Promise<CreateAlimentoDto[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('alimento')
      .select(`
        id_alimento,
        descricao,
        energia_kcal,
        proteina_g,
        lipidios_g,
        carboidratos_g
        `);

    if (error) {
      console.error('Erro ao buscar alimentos:', error);
      throw error;
    }

    return data as CreateAlimentoDto[];
  }

  async findPage(offset: number): Promise<CreateAlimentoDto[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('alimento')
      .select(`
        id_alimento,
        descricao,
        energia_kcal,
        proteina_g,
        lipidios_g,
        carboidratos_g
        `)
      .order('id_alimento', { ascending: true })
      .range(offset, offset + this.tamanhoPagina - 1);

    if (error) {
      console.error('Erro ao buscar página de alimentos:', error);
      throw error;
    }

    return data as CreateAlimentoDto[];
  }
}
