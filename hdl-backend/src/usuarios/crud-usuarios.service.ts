// esta classe implementa CRUDInterface, com objetivo de fazer operacoes de usuarios no banco de dados

import { CRUDInterface } from '../database/crud.interface.js';
import { Usuario } from './entities/usuario.entity.js';
import { CadastroDto } from '../auth/DTOs/cadastroDto.js';
import { LoginDto } from '../auth/DTOs/LoginDto.js';
import { v4 as uuidv4 } from 'uuid';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { CadastroNutricionistaDto } from '../auth/DTOs/cadastroNutriDto.js';
import { SupabaseService } from '../supabase/supabase.service.js';
import { CadastroPacienteDto } from '../auth/DTOs/cadastroPacienteDTO.js';

@Injectable()
export class CRUDUsuario implements CRUDInterface<Usuario> {
  async buscarMetasPaciente(uuid: string, nutricionistaId?: string) {
    let consulta = this.supabaseService
      .getClient()
      .from('paciente')
      .select(
        'meta_calorias, meta_carboidrato, meta_proteina, meta_gordura, meta_hidratacao',
      )
      .eq('uuid', uuid);
    if (nutricionistaId !== undefined) {
      consulta = consulta.eq('uuid_nutricionista', nutricionistaId);
    }
    const { data, error } = await consulta.maybeSingle();
    if (error) throw error;
    if (!data) {
      throw new NotFoundException('Paciente não encontrado.');
    }
    return {
      caloriaMeta: Number(data.meta_calorias ?? 0),
      carboMeta: Number(data.meta_carboidrato ?? 0),
      proteinaMeta: Number(data.meta_proteina ?? 0),
      gorduraMeta: Number(data.meta_gordura ?? 0),
      hidratacaoMeta: Number(data.meta_hidratacao ?? 0),
    };
  }
  constructor(private readonly supabaseService: SupabaseService) {}

  async atualizarMetasPaciente(
    uuidPaciente: string,
    nutricionistaId: string,
    metas: {
      caloriaMeta: number;
      carboMeta: number;
      proteinaMeta: number;
      gorduraMeta: number;
      hidratacaoMeta: number;
    },
  ) {
    // Valida os valores recebidos
    if (
      !metas ||
      ![
        metas.caloriaMeta,
        metas.carboMeta,
        metas.proteinaMeta,
        metas.gorduraMeta,
        metas.hidratacaoMeta,
      ].every((valor) => Number.isFinite(valor) && valor >= 0)
    ) {
      throw new BadRequestException('Metas nutricionais inválidas.');
    }

    // Atualiza as metas no banco
    const { data, error } = await this.supabaseService
      .getClient()
      .from('paciente')
      .update({
        meta_calorias: metas.caloriaMeta,
        meta_carboidrato: metas.carboMeta,
        meta_proteina: metas.proteinaMeta,
        meta_gordura: metas.gorduraMeta,
        meta_hidratacao: metas.hidratacaoMeta,
      })
      .eq('uuid', uuidPaciente)
      .eq('uuid_nutricionista', nutricionistaId)
      .select('uuid')
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      throw new NotFoundException('Paciente não encontrado ou não vinculado.');
    }

    return this.buscarMetasPaciente(uuidPaciente, nutricionistaId);
  }

  async create(dto: CadastroDto): Promise<string> {
    // vai ser usado apenas para criar o registro do novo usuario no banco de dados
    dto.uuid = uuidv4();
    const { error } = await this.supabaseService
      .getClient()
      .from('usuario')
      .insert({
        uuid: dto.uuid,
        nome: dto.nome,
        email: dto.email,
        senha_hash: dto.senha,
      });

    if (error) {
      console.error('Erro ao criar usuário no banco de dados:', error);
      throw error;
    }

    return dto.uuid;
  }

  async read(dto: LoginDto): Promise<{}[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('usuario')
      .select('uuid, nome, email, senha_hash, telefone, foto')
      .eq('email', dto.email)
      .limit(1);

    if (error) {
      console.error('Erro ao ler usuário do banco de dados:', error);
      throw error;
    }

    if (!data) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return data as {}[];
  }

  update(id: string, data: CadastroDto): Promise<Usuario> {
    // vai ser usado quando o usuario quiser modificar algum dado do seu perfil
    return new Promise<Usuario>((resolve, reject) => {});
  }

  delete(id: string): Promise<void> {
    // unicamente utilizado para remover
    return new Promise<void>((resolve, reject) => {
      // o delete vai pegar um dado id e simplesmente dar um DROP no SQL, em geral bem simples
    });
  }

  async createNutri(dto: CadastroNutricionistaDto): Promise<string> {
    const { error } = await this.supabaseService
      .getClient()
      .from('nutricionista')
      .insert({ uuid: dto.uuid, crn: dto.crn });

    if (error) {
      console.error('Erro ao criar nutricionista no banco de dados:', error);
      throw error;
    }

    return dto.uuid;
  }

  async readNutriById(id: string): Promise<{}[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('nutricionista')
      .select('uuid, crn')
      .eq('uuid', id)
      .limit(1);

    if (error) {
      console.error('Erro ao ler nutricionista do banco:', error);
      throw error;
    }

    if (!data) throw new NotFoundException('Nutricionista não encontrado');

    return data as {}[];
  }

  async readNutriByCrn(crn: string): Promise<{}[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('nutricionista')
      .select('uuid, crn')
      .eq('crn', crn)
      .limit(1);

    if (error) {
      console.error('Erro ao ler nutricionista do banco:', error);
      throw error;
    }

    if (!data) throw new NotFoundException('Nutricionista não encontrado');

    return data as {}[];
  }

  async readUsuarioById(uuid: string): Promise<{}[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('usuario')
      .select('uuid, nome, email, senha_hash, telefone, foto')
      .eq('uuid', uuid)
      .limit(1);

    if (error) {
      console.error('Erro ao ler usuário do banco de dados:', error);
      throw error;
    }

    if (!data) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return data as {}[];
  }

  async createPaciente(
    dto: CadastroPacienteDto,
    uuid_nutri: string,
  ): Promise<string> {
    const { error } = await this.supabaseService
      .getClient()
      .from('paciente')
      .insert({
        uuid: dto.uuid,
        uuid_nutricionista: uuid_nutri,
        meta: dto.meta,
        data_nascimento: dto.data_nascimento,
        preferencias: dto.preferencias,
        restricoes: dto.restricoes,
      });

    if (error) {
      console.error('Erro ao criar paciente no banco de dados:', error);
      throw error;
    }

    return dto.uuid;
  }

  async readPaciente(uuid: string): Promise<{}[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('paciente')
      .select(
        'uuid, uuid_nutricionista, meta, data_nascimento, preferencias, restricoes',
      )
      .eq('uuid', uuid)
      .limit(1);

    if (error) {
      console.error('Erro ao ler paciente do banco de dados:', error);
      throw error;
    }

    if (!data) {
      throw new NotFoundException('Paciente não encontrado');
    }

    return data as {}[];
  }

  // Lista somente os pacientes vinculados ao nutricionista autenticado.
  // A relação paciente -> usuario deve estar definida no Supabase.
  async listarMeusPacientes(nutricionistaId: string) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('paciente')
      .select(
        `
        uuid,
        uuid_nutricionista,
        meta,
        data_nascimento,
        usuario (
          nome,
          email,
          telefone,
          foto
        )
      `,
      )
      .eq('uuid_nutricionista', nutricionistaId);

    if (error) {
      console.error('Erro ao buscar pacientes:', error);
      throw error;
    }

    return data ?? [];
  }

  async listarMedicoesPaciente(uuidPaciente: string) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('medicao_corporal')
      .select('data_medicao, peso_kg')
      .eq('uuid_paciente', uuidPaciente)
      .order('data_medicao', { ascending: true });

    if (error) throw error;

    return (data ?? [])
      .filter((m) => m.peso_kg != null)
      .map((m) => ({
        data: m.data_medicao,
        peso: Number(m.peso_kg),
      }));
  }
}
