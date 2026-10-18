import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';
import { GastoEnergeticoDto } from './dto/gasto-energetico.dto.js';
import { GastoEnergeticoResumoDto } from './dto/gasto-energetico-resumo.dto.js';
import { estrategias, MetodoCalculo } from './formula.strategy.js';

@Injectable()
export class GastoEnergeticoService {
  constructor(private readonly supabaseService: SupabaseService) {}

    async buscarDados(uuidPaciente: string): Promise<GastoEnergeticoDto> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('calculo_gasto_energetico')
            .select('uuid_paciente, peso_kg, altura_cm, idade_anos, sexo_calculo, metodo')
            .eq('uuid_paciente', uuidPaciente)
            .order('data_calculo', { ascending: false })
            .limit(1)
            .maybeSingle();

        if (error) {
            throw error;
        }

        if (!data) {
            throw new NotFoundException(`Nenhum cálculo encontrado para o paciente ${uuidPaciente}`);
        }

        return data as GastoEnergeticoDto;
    }

    async calcular(uuidPaciente: string): Promise<GastoEnergeticoResumoDto> {
        const dto = await this.buscarDados(uuidPaciente);
        const estrategia = estrategias[dto.metodo as MetodoCalculo];

        if (!estrategia) {
            throw new BadRequestException(`Método de cálculo inválido: ${dto.metodo}`);
        }

        const tmbKcal = estrategia.calcular({
            peso: dto.peso_kg,
            altura: dto.altura_cm,
            idade: dto.idade_anos,
            sexo: dto.sexo_calculo,
        });

        const nivelAtividade = 'Moderado';
        const fatorAtividade = 1.55;
        const getKcal = tmbKcal * fatorAtividade;

        return {
            ...dto,
            data_calculo: new Date().toISOString(),
            tmb_kcal: tmbKcal,
            nivel_atividade: nivelAtividade, 
            fator_atividade: fatorAtividade, 
            get_kcal: getKcal,
        };
    }

    async salvar(dto: GastoEnergeticoResumoDto): Promise<GastoEnergeticoResumoDto> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('calculo_gasto_energetico')
            .insert(dto)
            .select()
            .single();

        if (error) {
            throw error;
        }

        return data as GastoEnergeticoResumoDto;
    }

    async calcularESalvar(uuidPaciente: string): Promise<GastoEnergeticoResumoDto> {
        const resumo = await this.calcular(uuidPaciente);
        return this.salvar(resumo);
    }
}
