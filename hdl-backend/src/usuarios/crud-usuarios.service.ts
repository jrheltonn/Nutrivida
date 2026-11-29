// esta classe implementa CRUDInterface, com objetivo de fazer operacoes de usuarios no banco de dados

import { v4 as uuidv4 } from 'uuid';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { CadastroDto } from '../auth/DTOs/cadastroDto.js';
import { CadastroNutricionistaDto } from '../auth/DTOs/cadastroNutriDto.js';
import { CadastroPacienteDto } from '../auth/DTOs/cadastroPacienteDTO.js';
import { LoginDto } from '../auth/DTOs/LoginDto.js';
import { UpdatePacienteDto } from '../auth/DTOs/updatePacienteDto.js';
import { UpdateUsuarioDto } from '../auth/DTOs/updateUsuarioDto.js';
import { CRUDInterface } from '../database/crud.interface.js';
import { SupabaseService } from '../supabase/supabase.service.js';
import type { UpdateMetasPacienteDto } from './dto/update-metas-paciente.dto.js';
import { Usuario } from './entities/usuario.entity.js';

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

  async update(dto: UpdateUsuarioDto): Promise<{}[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('usuario')
      .update({
        nome: dto.nome,
        senha_hash: dto.senha,
        telefone: dto.telefone,
        foto: dto.foto,
      })
      .eq('uuid', dto.uuid)
      .select();

    if (error) {
      throw error;
    }

    if (!data) {
      throw new NotFoundException();
    }

    return data as {}[];
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabaseService
      .getClient()
      .from('usuario')
      .delete()
      .eq('uuid', id);

    if (error) {
      throw error;
    }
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

    const { error: erroMedicao } = await this.supabaseService
      .getClient()
      .from('medicao_corporal')
      .insert({
        uuid_paciente: dto.uuid,
        data_medicao: new Date().toISOString().slice(0, 10),
        peso_kg: dto.peso_kg,
        altura_cm: dto.altura_cm,
        cintura_cm: dto.cintura_cm,
        quadril_cm: dto.quadril_cm,
      });

    if (erroMedicao) {
      console.error('Erro ao criar medição inicial do paciente:', erroMedicao);
      throw erroMedicao;
    }

    return dto.uuid;
  }

  async readPaciente(uuid: string): Promise<{}[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('paciente')
      .select(
        'uuid, uuid_nutricionista, meta, data_nascimento, preferencias, restricoes, primeiro_acesso',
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

  async updatePaciente(dto: UpdatePacienteDto): Promise<{}[]> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('paciente')
      .update({
        meta: dto.meta,
        data_nascimento: dto.data_nascimento,
        preferencias: dto.preferencias,
        restricoes: dto.restricoes,
        primeiro_acesso: dto.primeiro_acesso,
      })
      .eq('uuid', dto.uuid)
      .select();

    if (error) {
      throw error;
    }

    if (!data) {
      throw new NotFoundException();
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
      .order('data_medicao', { ascending: true })
      .order('id_medicao', { ascending: true });

    if (error) throw error;

    return (data ?? [])
      .filter((m) => m.peso_kg != null)
      .map((m) => ({
        data: m.data_medicao,
        peso: Number(m.peso_kg),
      }));
  }

  async criarMedicaoPaciente(
    uuidPaciente: string,
    dto: {
      data_medicao: string;
      peso_kg: number;
      altura_cm?: number | null;
      cintura_cm?: number | null;
      quadril_cm?: number | null;
    },
  ) {
    const { data: medicaoExistente, error: erroBusca } =
      await this.supabaseService
        .getClient()
        .from('medicao_corporal')
        .select('id_medicao')
        .eq('uuid_paciente', uuidPaciente)
        .eq('data_medicao', dto.data_medicao)
        .order('id_medicao', { ascending: false })
        .limit(1)
        .maybeSingle();

    if (erroBusca) throw erroBusca;

    if (medicaoExistente) {
      const { data, error } = await this.supabaseService
        .getClient()
        .from('medicao_corporal')
        .update({
          peso_kg: dto.peso_kg,
          altura_cm: dto.altura_cm ?? null,
          cintura_cm: dto.cintura_cm ?? null,
          quadril_cm: dto.quadril_cm ?? null,
        })
        .eq('id_medicao', medicaoExistente.id_medicao)
        .select('data_medicao, peso_kg')
        .single();

      if (error) throw error;

      return {
        data: data.data_medicao,
        peso: Number(data.peso_kg),
      };
    }

    const { data, error } = await this.supabaseService
      .getClient()
      .from('medicao_corporal')
      .insert({
        uuid_paciente: uuidPaciente,
        data_medicao: dto.data_medicao,
        peso_kg: dto.peso_kg,
        altura_cm: dto.altura_cm ?? null,
        cintura_cm: dto.cintura_cm ?? null,
        quadril_cm: dto.quadril_cm ?? null,
      })
      .select('data_medicao, peso_kg')
      .single();

    if (error) throw error;

    return {
      data: data.data_medicao,
      peso: Number(data.peso_kg),
    };
  }

  async validarVinculoPacienteNutricionista(
    uuidPaciente: string,
    uuidNutricionista: string,
  ): Promise<void> {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('paciente')
      .select('uuid, uuid_nutricionista')
      .eq('uuid', uuidPaciente)
      .maybeSingle(); // com isso o supabase retorna null

    if (error) {
      console.error('Erro ao verificar vínculo do paciente:', error);
      throw error;
    }

    if (!data) {
      throw new NotFoundException('Paciente não encontrado.');
    }

    if (data.uuid_nutricionista !== uuidNutricionista) {
      throw new ForbiddenException(
        'Você não tem permissão para alterar dados deste paciente.',
      );
    }
  }

  async atualizarMetasPaciente(
    uuidPaciente: string,
    uuidNutricionista: string,
    dto: UpdateMetasPacienteDto,
  ) {
    // verificando se o paciente tem o vinculo com o nutricionista
    await this.validarVinculoPacienteNutricionista(
      uuidPaciente,
      uuidNutricionista,
    );

    if (!dto) {
      throw new BadRequestException('Metas nutricionais inválidas.');
    }

    const dadosAtualizacao: Record<string, number> = {};

    if (dto.caloriaMeta !== undefined) {
      dadosAtualizacao.meta_calorias = dto.caloriaMeta;
    }
    if (dto.carboMeta !== undefined) {
      dadosAtualizacao.meta_carboidrato = dto.carboMeta;
    }
    if (dto.proteinaMeta !== undefined) {
      dadosAtualizacao.meta_proteina = dto.proteinaMeta;
    }
    if (dto.gorduraMeta !== undefined) {
      dadosAtualizacao.meta_gordura = dto.gorduraMeta;
    }
    if (dto.hidratacaoMeta !== undefined) {
      dadosAtualizacao.meta_hidratacao = dto.hidratacaoMeta;
    }

    if (
      !Object.values(dadosAtualizacao).every(
        (valor) => Number.isFinite(valor) && valor >= 0,
      )
    ) {
      throw new BadRequestException('Metas nutricionais inválidas.');
    }

    // Só vai fazer o update se houver algum campo enviado
    if (Object.keys(dadosAtualizacao).length > 0) {
      const { data, error } = await this.supabaseService
        .getClient()
        .from('paciente')
        .update(dadosAtualizacao)
        .eq('uuid', uuidPaciente)
        .eq('uuid_nutricionista', uuidNutricionista)
        .select('uuid')
        .maybeSingle();

      if (error) {
        console.error('Erro ao atualizar metas do paciente:', error);
        throw error;
      }
      if (!data) {
        throw new NotFoundException(
          'Paciente não encontrado ou não vinculado.',
        );
      }
    }
    return this.buscarMetasPaciente(uuidPaciente, uuidNutricionista);
  }
}
