import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDietaDto } from './dto/create-dieta.dto.js';
import { Dieta } from './entities/dieta.entity.js';
import { UpdateDietaDto } from './dto/update-dieta.dto.js';
import { SupabaseService } from '../supabase/supabase.service.js';
import { CreateDiaDietaDto } from './dto/create-diadieta.dto.js';
import { CreateRefeicaoDto } from './dto/create-refeicao.dto.js';
import { CreateUnidadeRefeicaoDto } from './dto/create-unidaderefeicao.dto.js';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class DietaService {
  private db: SupabaseClient;
  constructor(private readonly supabaseService: SupabaseService) {
    this.db = this.supabaseService.getClient();
  }

  async create(
    dto: CreateDietaDto,
    pacienteId: string,
    nutricionistaId: string,
  ): Promise<Dieta> {
    const { data: dieta, error } = await this.db
      .from('dieta')
      .insert({
        uuid_paciente: pacienteId,
        uuid_nutricionista: nutricionistaId,
        nome: dto.nome,
        descricao: dto.descricao ?? null,
      })
      .select('id')
      .single();

    if (error) throw error;

    await this.insertDias(dieta.id, dto.dias);
    const inserida = await this.findById(dieta.id);
    if (!inserida) throw new Error('Erro ao criar a dieta.');
    return inserida;
  }

  async findById(id: string): Promise<Dieta | null> {
    const { data, error } = await this.db
      .from('dieta')
      .select(
        `
                                id,
                                uuid_paciente,
                                uuid_nutricionista,
                                nome,
                                descricao,
                                dias:dia_dieta (
                                        id,
                                        dieta_id,
                                        dia_da_semana,
                                        refeicoes:refeicao (
                                                id,
                                                dia_dieta_id,
                                                tipo,
                                                horario,
                                                ordem,
                                                local,
                                                itens:unidade_refeicao (
                                                        id,
                                                        refeicao_id,
                                                        alimento_id,
                                                        quantidade,
                                                        alimento:alimento (
                                                                id_alimento,
                                                                descricao,
                                                                energia_kcal,
                                                                proteina_g,
                                                                carboidratos_g,
                                                                lipidios_g
                                                        ),
                                                        substitutos:substituto_refeicao (
                                                                alimento_id,
                                                                quantidade,
                                                                alimento:alimento (
                                                                        id_alimento,
                                                                        descricao,
                                                                        energia_kcal,
                                                                        proteina_g,
                                                                        carboidratos_g,
                                                                        lipidios_g
                                                                )
                                                        )
                                                )
                                        )
                                )
                        `,
      )
      .eq('id', id)
      .order('dia_da_semana', {
        referencedTable: 'dia_dieta',
        ascending: true,
      })
      .order('ordem', {
        referencedTable: 'dia_dieta.refeicao',
        ascending: true,
      })
      .maybeSingle();

    if (error) throw error;
    if (!data) return null;
    return this.mapDieta(data);
  }

  async findAll(pacienteId: string): Promise<Dieta[]> {
    const { data, error } = await this.db
      .from('dieta')
      .select(
        `
                                id,
                                uuid_paciente,
                                uuid_nutricionista,
                                nome,
                                descricao,
                                dias:dia_dieta (
                                        id,
                                        dieta_id,
                                        dia_da_semana,
                                        refeicoes:refeicao (
                                                id,
                                                dia_dieta_id,
                                                tipo,
                                                horario,
                                                ordem,
                                                local,
                                                itens:unidade_refeicao (
                                                        id,
                                                        refeicao_id,
                                                        alimento_id,
                                                        quantidade,
                                                        alimento:alimento (
                                                                id_alimento,
                                                                descricao,
                                                                energia_kcal,
                                                                proteina_g,
                                                                carboidratos_g,
                                                                lipidios_g
                                                        ),
                                                        substitutos:substituto_refeicao (
                                                                alimento_id,
                                                                quantidade,
                                                                alimento:alimento (
                                                                        id_alimento,
                                                                        descricao,
                                                                        energia_kcal,
                                                                        proteina_g,
                                                                        carboidratos_g,
                                                                        lipidios_g
                                                                )
                                                        )
                                                )
                                        )
                                )
                        `,
      )
      .eq('uuid_paciente', pacienteId)
      .order('criado_em', { ascending: false });

    if (error) throw error;
    return (data ?? []).map((dieta) => this.mapDieta(dieta));
  }

  async updateMetadados(
    id: string,
    dto: UpdateDietaDto,
  ): Promise<Dieta | null> {
    const updates = {
      nome: dto.nome,
      descricao: dto.descricao,
      atualizado_em: new Date().toISOString(),
    };

    const { data, error } = await this.db
      .from('dieta')
      .update(updates)
      .eq('id', id)
      .select('id')
      .maybeSingle();

    if (error) throw error;
    if (!data) return null;

    return this.findById(id);
  }

  async remove(id: string): Promise<void> {
    const { data, error } = await this.db
      .from('dieta')
      .delete()
      .eq('id', id)
      .select('id')
      .maybeSingle();

    if (error) throw error;
    if (!data) throw new NotFoundException(`Dieta ${id} nao encontrada`);
  }

  async replace(id: string, dto: CreateDietaDto): Promise<Dieta | null> {
    const { data, error: erroBusca } = await this.db
      .from('dieta')
      .select('id')
      .eq('id', id)
      .maybeSingle();
    if (erroBusca) throw erroBusca;
    if (data == null) return null;

    const { error: erroUpdate } = await this.db
      .from('dieta')
      .update({
        nome: dto.nome,
        descricao: dto.descricao ?? null,
        atualizado_em: new Date().toISOString(),
      })
      .eq('id', id);
    if (erroUpdate) throw erroUpdate;

    const { error: erroDelete } = await this.db
      .from('dia_dieta')
      .delete()
      .eq('dieta_id', id);
    if (erroDelete) throw erroDelete;

    await this.insertDias(id, dto.dias);
    return this.findById(id);
  }

  private async insertDias(
    dietaId: string,
    dias: CreateDiaDietaDto[],
  ): Promise<void> {
    for (const dia of dias) {
      const { data, error } = await this.db
        .from('dia_dieta')
        .insert({
          dieta_id: dietaId,
          dia_da_semana: dia.dia_da_semana,
        })
        .select('id')
        .single();

      if (error) throw error;

      await this.insertRefeicoes(data.id, dia.refeicoes);
    }
  }

  private async insertRefeicoes(
    diaDietaId: string,
    refeicoes: CreateRefeicaoDto[],
  ): Promise<void> {
    for (const [index, refeicao] of refeicoes.entries()) {
      const { data, error } = await this.db
        .from('refeicao')
        .insert({
          dia_dieta_id: diaDietaId,
          tipo: refeicao.tipo,
          ordem: index + 1,
          horario: refeicao.horario ?? null,
        })
        .select('id')
        .single();

      if (error) throw error;

      await this.insertItens(data.id, refeicao.itens);
    }
  }

  private async insertItens(
    refeicaoId: string,
    itens: CreateUnidadeRefeicaoDto[],
  ): Promise<void> {
    for (const item of itens) {
      const { data, error } = await this.db
        .from('unidade_refeicao')
        .insert({
          refeicao_id: refeicaoId,
          alimento_id: item.alimento_id,
          quantidade: item.quantidade,
        })
        .select('id')
        .single();

      if (error) throw error;
      if (!item.substitutos?.length) continue;

      const { error: erroSubstitutos } = await this.db
        .from('substituto_refeicao')
        .insert(
          item.substitutos.map((substituto) => ({
            unidade_refeicao_id: data.id,
            alimento_id: substituto.alimentoId,
            quantidade: substituto.quantidade,
          })),
        );
      if (erroSubstitutos) throw erroSubstitutos;
    }
  }

  private mapDieta(data: any): Dieta {
    return {
      ...data,
      dias: data.dias.map((dia: any) => ({
        ...dia,
        refeicoes: dia.refeicoes.map(
          ({ ordem, ...refeicao }: any) => ({
            ...refeicao,
            horario: refeicao.horario?.slice(0, 5) ?? null,
          }),
        ),
      })),
    } as Dieta;
  }
}
