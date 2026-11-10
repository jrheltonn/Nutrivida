import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';
import { CreateConsumoDto, TipoRefeicao } from './dto/create-consumo.dto.js';

const HORARIOS_PADRAO: Record<TipoRefeicao, string> = {
    [TipoRefeicao.CAFE_DA_MANHA]: '08:00:00',
    [TipoRefeicao.ALMOCO]: '12:00:00',
    [TipoRefeicao.LANCHE]: '16:00:00',
    [TipoRefeicao.JANTAR]: '20:00:00',
};

const DIAS_SEMANA = [
    'DOMINGO',
    'SEGUNDA',
    'TERCA',
    'QUARTA',
    'QUINTA',
    'SEXTA',
    'SABADO',
];

@Injectable()
export class ConsumoService {
    constructor(private readonly supabaseService: SupabaseService) {}

    private obterDiaSemana(data: string): string {
        const [ano, mes, dia] = data.split('-').map(Number);
        const dataUtc = new Date(Date.UTC(ano, mes - 1, dia));
        return DIAS_SEMANA[dataUtc.getUTCDay()];
    }

    async create(uuidPaciente: string, dto: CreateConsumoDto) {
        const supabase = this.supabaseService.getClient();
        const diaSemana = this.obterDiaSemana(dto.data_consumo);

        const { data: consumoExistente, error: erroBusca } = await supabase
            .from('consumo')
            .select('id_consumo')
            .eq('uuid_paciente', uuidPaciente)
            .eq('data_consumo', dto.data_consumo)
            .eq('tipo_refeicao', dto.tipo_refeicao)
            .maybeSingle();

        if (erroBusca) {
            throw new BadRequestException(
                `Erro ao buscar consumo: ${erroBusca.message}`,
            );
        }

        let idConsumo: number;
        let consumoFoiCriado = false;

        if (consumoExistente) {
            idConsumo = consumoExistente.id_consumo;
        } else {
            const { data: consumoCriado, error: erroConsumo } = await supabase
                .from('consumo')
                .insert({
                    uuid_paciente: uuidPaciente,
                    data_consumo: dto.data_consumo,
                    horario: dto.horario ?? HORARIOS_PADRAO[dto.tipo_refeicao],
                    dia_semana: diaSemana,
                    tipo_refeicao: dto.tipo_refeicao,
                })
                .select('id_consumo')
                .single();

            if (erroConsumo) {
                // Duas requisições simultâneas podem tentar criar o mesmo consumo.
                // Nesse caso, reaproveita o registro que já foi gravado.
                if ((erroConsumo as any).code === '23505') {
                    const { data: reencontrado, error: erroReencontro } =
                        await supabase
                            .from('consumo')
                            .select('id_consumo')
                            .eq('uuid_paciente', uuidPaciente)
                            .eq('data_consumo', dto.data_consumo)
                            .eq('tipo_refeicao', dto.tipo_refeicao)
                            .single();

                    if (erroReencontro) {
                        throw new BadRequestException(
                            `Erro ao criar consumo: ${erroConsumo.message}`,
                        );
                    }

                    idConsumo = reencontrado.id_consumo;
                } else {
                    throw new BadRequestException(
                        `Erro ao criar consumo: ${erroConsumo.message}`,
                    );
                }
            } else {
                idConsumo = consumoCriado.id_consumo;
                consumoFoiCriado = true;
            }
        }

        const { data: itensAtuais, error: erroItensAtuais } = await supabase
            .from('item_consumido')
            .select('id_alimento, quantidade_g')
            .eq('id_consumo', idConsumo);

        if (erroItensAtuais) {
            throw new BadRequestException(
                `Erro ao buscar itens consumidos: ${erroItensAtuais.message}`,
            );
        }

        const quantidadesPorAlimento = new Map<number, number>();

        for (const item of itensAtuais ?? []) {
            quantidadesPorAlimento.set(
                item.id_alimento,
                Number(item.quantidade_g),
            );
        }

        for (const item of dto.itens) {
            const quantidadeAtual =
                quantidadesPorAlimento.get(item.id_alimento) ?? 0;
            quantidadesPorAlimento.set(
                item.id_alimento,
                quantidadeAtual + item.quantidade_g,
            );
        }

        const itensParaSalvar = Array.from(
            quantidadesPorAlimento.entries(),
        ).map(([idAlimento, quantidadeG]) => ({
            id_consumo: idConsumo,
            id_alimento: idAlimento,
            quantidade_g: quantidadeG,
        }));

        const { error: erroSalvarItens } = await supabase
            .from('item_consumido')
            .upsert(itensParaSalvar, {
                onConflict: 'id_consumo,id_alimento',
            });

        if (erroSalvarItens) {
            if (consumoFoiCriado) {
                await supabase
                    .from('consumo')
                    .delete()
                    .eq('id_consumo', idConsumo);
            }

            throw new BadRequestException(
                `Erro ao salvar os itens consumidos: ${erroSalvarItens.message}`,
            );
        }

        return this.findByDate(uuidPaciente, dto.data_consumo);
    }

    async findByDate(uuidPaciente: string, data: string) {
        const supabase = this.supabaseService.getClient();

        const { data: consumos, error } = await supabase
            .from('consumo')
            .select(
                `
                id_consumo,
                data_consumo,
                horario,
                dia_semana,
                tipo_refeicao,
                item_consumido (
                    id_alimento,
                    quantidade_g,
                    alimento (
                        id_alimento,
                        descricao,
                        energia_kcal,
                        proteina_g,
                        carboidratos_g,
                        lipidios_g
                    )
                )
            `,
            )
            .eq('uuid_paciente', uuidPaciente)
            .eq('data_consumo', data)
            .order('horario', { ascending: true });

        if (error) {
            throw new BadRequestException(
                `Erro ao buscar o diário: ${error.message}`,
            );
        }

        return consumos ?? [];
    }

    async removeItem(
        uuidPaciente: string,
        idConsumo: number,
        idAlimento: number,
    ) {
        const supabase = this.supabaseService.getClient();

        const { data: consumo, error: erroConsumo } = await supabase
            .from('consumo')
            .select('id_consumo')
            .eq('id_consumo', idConsumo)
            .eq('uuid_paciente', uuidPaciente)
            .maybeSingle();

        if (erroConsumo) {
            throw new BadRequestException(
                `Erro ao buscar consumo: ${erroConsumo.message}`,
            );
        }

        if (!consumo) {
            throw new NotFoundException('Consumo não encontrado');
        }

        const { error: erroRemocao } = await supabase
            .from('item_consumido')
            .delete()
            .eq('id_consumo', idConsumo)
            .eq('id_alimento', idAlimento);

        if (erroRemocao) {
            throw new BadRequestException(
                `Erro ao remover item: ${erroRemocao.message}`,
            );
        }

        const { count, error: erroContagem } = await supabase
            .from('item_consumido')
            .select('id_alimento', { count: 'exact', head: true })
            .eq('id_consumo', idConsumo);

        if (erroContagem) {
            throw new BadRequestException(
                `Erro ao verificar itens restantes: ${erroContagem.message}`,
            );
        }

        if (!count) {
            const { error: erroExclusaoConsumo } = await supabase
                .from('consumo')
                .delete()
                .eq('id_consumo', idConsumo);

            if (erroExclusaoConsumo) {
                throw new BadRequestException(
                    `Erro ao remover consumo vazio: ${erroExclusaoConsumo.message}`,
                );
            }
        }

        return { message: 'Item removido com sucesso' };
    }
}
