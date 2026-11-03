import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';
import { GastoEnergeticoDto } from './dto/gasto-energetico.dto.js';
import { GastoEnergeticoUpdateDto } from './dto/gasto-energetico-update.dto.js';
import { estrategias, MetodoCalculo } from './formula.strategy.js';

@Injectable()
export class GastoEnergeticoService {
  constructor(private readonly supabaseService: SupabaseService) {}
    async criar(uuidPaciente: string): Promise<GastoEnergeticoUpdateDto>{
        const { data, error } = await this.supabaseService
                .getClient()
                .from('calculo_gasto_energetico')
                .insert({
                    uuid_paciente: uuidPaciente,
                    data_calculo: new Date().toISOString(),
                    peso_kg: 80,
                    altura_cm: 170,
                    idade_anos: 20,
                    sexo_calculo: 'F',
                    metodo: "HarrisBenedict",
                    tmb_kcal: 80,
                    nivel_atividade: 'Moderado',
                    fator_atividade: 90.02,
                    get_kcal: 8,
                })
                .select()
                .single();

                if (error) {
                    throw error;
                }

                return data as GastoEnergeticoUpdateDto;
    }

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

    async calcular(uuidPaciente: string): Promise<GastoEnergeticoUpdateDto> {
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

    atualizar(dto: GastoEnergeticoUpdateDto): GastoEnergeticoUpdateDto {
        const estrategia = estrategias[dto.metodo as MetodoCalculo];
        if(!estrategia){
            throw new BadRequestException(`Método de cálculo inválido: ' ${dto.metodo}`);
        }

        const tmbKcal = estrategia.calcular({
            peso: dto.peso_kg,
            altura: dto.altura_cm,
            idade: dto.idade_anos,
            sexo: dto.sexo_calculo,
        });

        const nivelAtividade = dto.nivel_atividade ?? 'Moderado';
        const fatorAtividade = dto.fator_atividade ?? 1.55;

        return{
            ...dto,
            data_calculo: new Date().toISOString(),
            tmb_kcal:tmbKcal,
            nivel_atividade: nivelAtividade,
            fator_atividade: fatorAtividade,
            get_kcal: tmbKcal * fatorAtividade,
        };
    }

    async salvar(dto: GastoEnergeticoUpdateDto): Promise<GastoEnergeticoUpdateDto> {
        const conta = this.atualizar(dto);
        const client = this.supabaseService.getClient();

        const { data: atual, error: erroBusca } = await client
            .from('calculo_gasto_energetico')
            .select('uuid')
            .eq('uuid_paciente', dto.uuid_paciente)
            .order('data_calculo', { ascending: false })
            .limit(1)
            .maybeSingle();

        if (erroBusca) throw erroBusca;
        if (!atual){
            throw new NotFoundException(`Nenhum cálculo encontrado para o paciente ${dto.uuid_paciente}`);
        }

        const { data, error } = await client
                .from('calculo_gasto_energetico')
                .update(conta)
                .eq('uuid', atual.uuid)
                .select()
                .single();

        if(error) throw error;
        return data as GastoEnergeticoUpdateDto;
    }

}
