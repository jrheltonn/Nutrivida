import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { SupabaseService } from '../supabase/supabase.service.js';

export interface Consulta {
  id_consulta: number | string;
  data_consulta?: string;
  horario_inicio?: string;
  horario_fim?: string;
  local?: string;
  uuid_paciente?: string;
  uuid_nutricionista?: string;
  id_responsavel?: number;
}

export interface ConsultaHoje extends Consulta {
  nome_paciente: string;
}

function horarioEmSegundos(horario: string): number {
  const [hora, minuto, segundo = 0] = horario.split(':').map(Number);
  return hora * 3600 + minuto * 60 + segundo;
}

export function horariosSeSobrepoem(
  inicioA: string,
  fimA: string,
  inicioB: string,
  fimB: string,
): boolean {
  return (
    horarioEmSegundos(inicioA) < horarioEmSegundos(fimB) &&
    horarioEmSegundos(fimA) > horarioEmSegundos(inicioB)
  );
}

@Injectable()
export class ConsultaService {



  async findProximaConsulta(uuidPaciente: string) {
    const hoje = new Date().toISOString().slice(0, 10);
    const {data: consultas,error} = await this.supabase
    .from('consulta')
    .select('id_consulta, data_consulta, horario_inicio, uuid_nutricionista')
    .eq('uuid_paciente', uuidPaciente)
    .gte('data_consulta', hoje)
    .order('data_consulta', { ascending: true })
    .order('horario_inicio', { ascending: true })
    .limit(1);

  if (error) {
    throw new InternalServerErrorException(
      `Erro ao buscar próxima consulta: ${error.message}`,
    );
  }
  const consulta = consultas?.[0];
  if (!consulta) return null;

  const { data: usuario, error: erroUsuario } = await this.supabase
    .from('usuario')
    .select('nome, foto')
    .eq('uuid', consulta.uuid_nutricionista)
    .maybeSingle();

  if (erroUsuario) {
    throw new InternalServerErrorException(
      `Erro ao buscar nutricionista: ${erroUsuario.message}`,
    );
  }

  const { data: nutri, error: erroNutri } = await this.supabase
    .from('nutricionista')
    .select('crn')
    .eq('uuid', consulta.uuid_nutricionista)
    .maybeSingle();

  if (erroNutri) {
    throw new InternalServerErrorException(
      `Erro ao buscar CRN: ${erroNutri.message}`,
    );
  }
  const [ano, mes, dia] = String(consulta.data_consulta).split('-');
  const meses = ['Jan.', 'Fev.', 'Mar.', 'Abr.', 'Mai.', 'Jun.', 'Jul.', 'Ago.', 'Set.', 'Out.', 'Nov.', 'Dez.'];
  return {
    nomeNutri: usuario?.nome ?? 'Nutricionista',
    crn: nutri?.crn ?? '',
    iconeNutri: usuario?.foto ?? '',
    horario: String(consulta.horario_inicio).slice(0, 5), // "HH:MM"
    dia,
    mes: meses[Number(mes) - 1] ?? mes,
    ano,
  };
    
  }



  constructor(private readonly supabaseService: SupabaseService) {}

  private get supabase() {
    return this.supabaseService.getClient();
  }

  private async garantirHorarioDisponivel(
    uuidNutricionista: string,
    dataConsulta: string,
    horarioInicio: string,
    horarioFim: string,
    idIgnorado?: number | string,
  ): Promise<void> {
    const { data: consultas, error } = await this.supabase
      .from('consulta')
      .select('id_consulta, horario_inicio, horario_fim')
      .eq('uuid_nutricionista', uuidNutricionista)
      .eq('data_consulta', dataConsulta);

    if (error) {
      throw new InternalServerErrorException(
        `Erro ao verificar horários da agenda: ${error.message}`,
      );
    }

    const existeConflito = (consultas ?? []).some(
      (consulta) =>
        String(consulta.id_consulta) !== String(idIgnorado) &&
        horariosSeSobrepoem(
          horarioInicio,
          horarioFim,
          consulta.horario_inicio,
          consulta.horario_fim,
        ),
    );

    if (existeConflito) {
      throw new ConflictException('Esse horário já existe consulta agendada.');
    }
  }

  async create(createConsultaDto: CreateConsultaDto): Promise<Consulta> {
    await this.garantirHorarioDisponivel(
      createConsultaDto.uuid_nutricionista,
      createConsultaDto.data_consulta.slice(0, 10),
      createConsultaDto.horario_inicio,
      createConsultaDto.horario_fim,
    );

    // O id_consulta é gerado pelo banco; não gerar UUID no serviço.
    const { data, error } = await this.supabase
      .from('consulta')
      .insert(createConsultaDto)
      .select('*')
      .single();

    if (error) {
      throw new BadRequestException(`Erro ao criar consulta: ${error.message}`);
    }
    return data as Consulta;
  }

  async findAll(): Promise<Consulta[]> {
    const { data, error } = await this.supabase.from('consulta').select('*');
    if (error) {
      throw new InternalServerErrorException(
        `Erro ao buscar consultas: ${error.message}`,
      );
    }
    return (data ?? []) as Consulta[];
  }

  async findOne(id: string): Promise<Consulta> {
    const { data, error } = await this.supabase
      .from('consulta')
      .select('*')
      .eq('id_consulta', id)
      .maybeSingle();

    if (error) {
      throw new InternalServerErrorException(
        `Erro ao buscar consulta: ${error.message}`,
      );
    }
    if (!data) {
      throw new NotFoundException(
        `Consulta com o ID ${id} não foi encontrada.`,
      );
    }
    return data as Consulta;
  }

  async findByNutricionistaNoDia(
    uuidNutricionista: string,
    dataConsulta?: string,
  ): Promise<Consulta[]> {
    let query = this.supabase
      .from('consulta')
      .select('*')
      .eq('uuid_nutricionista', uuidNutricionista);

    if (dataConsulta) {
      query = query.eq('data_consulta', dataConsulta);
    }

    const { data, error } = await query;
    if (error) {
      throw new InternalServerErrorException(
        `Erro ao buscar consultas por nutricionista: ${error.message}`,
      );
    }
    return (data ?? []) as Consulta[];
  }

  async listarConsultasDeHoje(
    nutricionistaId: string,
  ): Promise<ConsultaHoje[]> {
    // Obtém a data civil de Brasília independentemente do fuso do servidor.
    const partes = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const obter = (tipo: string) =>
      partes.find((parte) => parte.type === tipo)?.value;
    const hoje = `${obter('year')}-${obter('month')}-${obter('day')}`;

    const { data: consultas, error } = await this.supabase
      .from('consulta')
      .select(
        'id_consulta, uuid_paciente, uuid_nutricionista, data_consulta, horario_inicio, horario_fim, local',
      )
      .eq('uuid_nutricionista', nutricionistaId)
      .eq('data_consulta', hoje)
      .order('horario_inicio', { ascending: true });

    if (error) {
      throw new InternalServerErrorException(
        `Erro ao buscar consultas de hoje: ${error.message}`,
      );
    }
    if (!consultas?.length) {
      return [];
    }

    const idsPacientes = [
      ...new Set(
        consultas.map((consulta) => consulta.uuid_paciente).filter(Boolean),
      ),
    ];
    const { data: usuarios, error: erroUsuarios } = await this.supabase
      .from('usuario')
      .select('uuid, nome')
      .in('uuid', idsPacientes);

    if (erroUsuarios) {
      throw new InternalServerErrorException(
        `Erro ao buscar nomes dos pacientes: ${erroUsuarios.message}`,
      );
    }

    const nomes = new Map(
      (usuarios ?? []).map((usuario) => [usuario.uuid, usuario.nome]),
    );
    return consultas.map((consulta) => ({
      ...consulta,
      nome_paciente: nomes.get(consulta.uuid_paciente) ?? 'Nome não informado',
    })) as ConsultaHoje[];
  }

  async findPacientesDoMedico(uuidNutricionista: string): Promise<string[]> {
    const { data, error } = await this.supabase
      .from('consulta')
      .select('uuid_paciente')
      .eq('uuid_nutricionista', uuidNutricionista)
      .not('uuid_paciente', 'is', null);

    if (error) {
      throw new InternalServerErrorException(
        `Erro ao buscar pacientes do nutricionista: ${error.message}`,
      );
    }
    return [
      ...new Set(
        (data ?? []).map((consulta) => consulta.uuid_paciente as string),
      ),
    ];
  }

  async update(
    id: string,
    updateConsultaDto: UpdateConsultaDto,
  ): Promise<Consulta> {
    const consultaAtual = await this.findOne(id);
    const dataConsulta =
      updateConsultaDto.data_consulta ?? consultaAtual.data_consulta;
    const horarioInicio =
      updateConsultaDto.horario_inicio ?? consultaAtual.horario_inicio;
    const horarioFim =
      updateConsultaDto.horario_fim ?? consultaAtual.horario_fim;
    if (
      !consultaAtual.uuid_nutricionista ||
      !dataConsulta ||
      !horarioInicio ||
      !horarioFim
    ) {
      throw new BadRequestException(
        'Não foi possível verificar o horário da consulta.',
      );
    }

    await this.garantirHorarioDisponivel(
      consultaAtual.uuid_nutricionista,
      dataConsulta.slice(0, 10),
      horarioInicio,
      horarioFim,
      consultaAtual.id_consulta,
    );

    const { id_consulta: _idIgnorado, ...dadosParaAtualizar } =
      updateConsultaDto as UpdateConsultaDto & {
        id_consulta?: number | string;
      };

    const { data, error } = await this.supabase
      .from('consulta')
      .update(dadosParaAtualizar)
      .eq('id_consulta', id)
      .select('*')
      .maybeSingle();

    if (error) {
      throw new BadRequestException(
        `Erro ao atualizar consulta: ${error.message}`,
      );
    }
    if (!data) {
      throw new NotFoundException(
        `Consulta com o ID ${id} não foi encontrada.`,
      );
    }
    return data as Consulta;
  }

  async remove(id: string): Promise<void> {
    const { data, error } = await this.supabase
      .from('consulta')
      .delete()
      .eq('id_consulta', id)
      .select('id_consulta');

    if (error) {
      throw new BadRequestException(
        `Erro ao excluir consulta: ${error.message}`,
      );
    }
    if (!data?.length) {
      throw new NotFoundException(
        `Consulta com o ID ${id} não foi encontrada.`,
      );
    }
  }
}
