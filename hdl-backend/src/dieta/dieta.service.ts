import {
  Injectable,
  InternalServerErrorException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { CreateDietaDto } from './dto/create-dieta.dto.js';
import { DietFactory } from './factories/dieta.factory.js';
import { Dieta } from './entities/dieta.entity.js';
import { UpdateDietaDto } from './dto/update-dieta.dto.js';
import { DiaDietaFactory } from './factories/diadieta.factory.js';
import { SupabaseService } from '../supabase/supabase.service.js';

@Injectable()
export class DietaService {
  constructor(private readonly supabaseService: SupabaseService) {}
  async create(
    dto: CreateDietaDto,
    pacienteId: string,
    nutricionistaId: string,
  ): Promise<Dieta> {
    // Cria o objeto da dieta utilizando a factory
    const dieta = DietFactory.create(dto, pacienteId); // throw error se o dto estiver malformado?
    // Recupera a conexão com o Supabase
    const supabase = this.supabaseService.getClient();
    // Busca o paciente no banco
    const { data: paciente, error: erroPaciente } = await supabase
      .from('paciente')
      .select('uuid, uuid_nutricionista')
      .eq('uuid', pacienteId)
      .maybeSingle();

    // Verifica se ocorreu um erro na consulta
    if (erroPaciente) {
      console.error('Erro ao consultar paciente:', erroPaciente);
      throw new InternalServerErrorException(
        'Não foi possível verificar o paciente',
      );
    }

    // Verifica se o paciente existe
    if (!paciente) {
      throw new NotFoundException('Paciente não encontrado');
    }

    // Verifica se o paciente pertence ao nutricionista
    if (paciente.uuid_nutricionista !== nutricionistaId) {
      throw new ForbiddenException(
        'Você não possui permissão para cadastrar dietas para este paciente',
      );
    }
    // Insere as informações na tabela dieta
    const { error } = await supabase.from('dieta').insert({
      id: dieta.id,
      nome: dieta.nome,
      uuid_paciente: pacienteId,
      uuid_nutricionista: nutricionistaId,
    });

    // Verifica se ocorreu algum erro
    if (error) {
      console.error('Erro ao salvar dieta:', error);
      throw new InternalServerErrorException('Não foi possível salvar a dieta');
    }
    // Prepara os dias para inserir no banco
    const diasParaSalvar = dieta.dias.map((dia) => ({
      id: dia.id,
      dieta_id: dieta.id,
      dia_da_semana: dia.diaDaSemana,
    }));
    if (diasParaSalvar.length > 0) {
      const { error: erroDias } = await supabase
        .from('dia_dieta')
        .insert(diasParaSalvar);
      if (erroDias) {
        console.error('Erro ao salvar dias:', erroDias);
        throw new InternalServerErrorException(
          'Não foi possível salvar os dias da dieta',
        );
      }
    }
    // Prepara as refeições para inserir no banco
    const refeicoesParaSalvar = dieta.dias.flatMap((dia) =>
      dia.refeicoes.map((refeicao) => ({
        id: refeicao.id,
        dia_dieta_id: dia.id,
        tipo: refeicao.tipo,
        horario: refeicao.horario ?? null,
      })),
    );
    if (refeicoesParaSalvar.length > 0) {
      const { error: erroRefeicoes } = await supabase
        .from('refeicao')
        .insert(refeicoesParaSalvar);
      if (erroRefeicoes) {
        console.error('Erro ao salvar refeições:', erroRefeicoes);

        throw new InternalServerErrorException(
          'Não foi possível salvar as refeições da dieta',
        );
      }
    }
    // Prepara os alimentos de todas as refeições
    const alimentosParaSalvar = dieta.dias.flatMap((dia) =>
      dia.refeicoes.flatMap((refeicao) =>
        refeicao.itens.map((item) => ({
          id: item.id,
          refeicao_id: refeicao.id,
          alimento_id: item.alimentoId,
          quantidade: item.quantidade,
        })),
      ),
    );
    //Colocando no supabase
    if (alimentosParaSalvar.length > 0) {
      const { error: erroAlimentos } = await supabase
        .from('unidade_refeicao')
        .insert(alimentosParaSalvar);

      if (erroAlimentos) {
        console.error('Erro ao salvar alimentos:', erroAlimentos);

        throw new InternalServerErrorException(
          'Não foi possível salvar os alimentos da dieta',
        );
      }
    }
    // Prepara os substitutos de todos os alimentos
    const substitutosParaSalvar = dieta.dias.flatMap((dia) =>
      dia.refeicoes.flatMap((refeicao) =>
        refeicao.itens.flatMap((item) =>
          item.substitutos.map((substituto) => ({
            id: substituto.id,
            unidade_refeicao_id: item.id,
            alimento_id: substituto.alimentoId,
            quantidade: substituto.quantidade,
          })),
        ),
      ),
    );
    // Insere os substitutos no Supabase
    if (substitutosParaSalvar.length > 0) {
      const { error: erroSubstitutos } = await supabase
        .from('substituto_refeicao')
        .insert(substitutosParaSalvar);

      if (erroSubstitutos) {
        console.error('Erro ao salvar substitutos:', erroSubstitutos);

        throw new InternalServerErrorException(
          'Não foi possível salvar os substitutos da dieta',
        );
      }
    }
    // adicionar na database
    return dieta;
  }

  async findById(id: string): Promise<Dieta | null> {
    // procurar na database por id
    return null; // placeholder
  }

  async findAll(pacienteId: string): Promise<Dieta[]> {
    // procurar na database por id do paciente
    return [];
  }

  async updateMetadados(
    id: string,
    dto: UpdateDietaDto,
  ): Promise<Dieta | null> {
    // encontrar por id a dieta
    let dieta: Dieta | null = await this.findById(id);
    if (dieta === null) return null;
    Object.assign(dieta, dto);
    // atualizar na database
    return dieta;
  }

  async remove(id: string): Promise<void> {
    // deletar a correspondente ou lançar erro se nao encontrada
    return;
  }

  async replace(id: string, dto: CreateDietaDto): Promise<Dieta | null> {
    let dieta: Dieta | null = await this.findById(id);
    if (dieta === null) return null;
    dieta.nome = dto.nome;
    dieta.dias = dieta.dias.map((dia) => DiaDietaFactory.create(dia, dieta.id));
    // atualizar na database
    return dieta;
  }
}
