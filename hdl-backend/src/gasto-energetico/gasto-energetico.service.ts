import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';
import { GastoEnergeticoDto } from './dto/gasto-energetico.dto.js';
import { GastoEnergeticoUpdateDto } from './dto/gasto-energetico-update.dto.js';
import { estrategias, MetodoCalculo } from './formula.strategy.js';

const fatoresAtividade: Record<string, number> = {
  Sedentário: 1.2,
  Leve: 1.375,
  Moderado: 1.55,
  Intenso: 1.725,
  'Muito intenso': 1.9,
};

@Injectable()
export class GastoEnergeticoService {
  constructor(private readonly supabaseService: SupabaseService) {}
  async buscarUltimo(uuidPaciente: string) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('calculo_gasto_energetico')
      .select('*')
      .eq('uuid_paciente', uuidPaciente)
      .order('data_calculo', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      throw error;
    }

    return data;
  }

  calcular(uuidPaciente: string, dto: GastoEnergeticoDto) {
    const estrategia = estrategias[dto.metodo as MetodoCalculo];

    if (!estrategia) {
      throw new BadRequestException(
        `Método de cálculo inválido: ${dto.metodo}`,
      );
    }

    const tmbKcal = estrategia.calcular({
      peso: dto.peso_kg,
      altura: dto.altura_cm,
      idade: dto.idade_anos,
      sexo: dto.sexo_calculo,
    });

    const fatorAtividade = fatoresAtividade[dto.nivel_atividade];

    if (!fatorAtividade) {
      throw new BadRequestException('Nível de atividade inválido.');
    }

    const getKcal = tmbKcal * fatorAtividade;

    return {
      ...dto,
      uuid_paciente: uuidPaciente,
      data_calculo: new Date().toISOString(),
      tmb_kcal: Number(tmbKcal.toFixed(2)),
      fator_atividade: fatorAtividade,
      get_kcal: Number(getKcal.toFixed(2)),
    };
  }

  async salvar(uuidPaciente: string, dto: GastoEnergeticoUpdateDto) {
    const resultado = this.calcular(uuidPaciente, dto);

    const { data, error } = await this.supabaseService
      .getClient()
      .from('calculo_gasto_energetico')
      .insert(resultado)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  }
}
