import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateConsumoDto } from './dto/create-consumo.dto.js';
import { SupabaseService } from '../supabase/supabase.service.js';

@Injectable()
export class ConsumoService {
  constructor(private readonly supabaseService: SupabaseService) {}
  async create(createConsumoDto: CreateConsumoDto) {
    const { itens, ...consumoData } = createConsumoDto;

    const supabase = this.supabaseService.getClient()

    const { data: consumoCriado, error: erroConsumo } = await supabase
      .from('consumo')
      .insert({ 
        data_consumo: consumoData.data_consumo,
        horario: consumoData.horario,
        dia_semana: consumoData.dia_semana,
        id_refeicao: consumoData.id_refeicao,
      })
      .select()
      .single();

      if (erroConsumo){
        throw new BadRequestException(`Erro ao criar consumo: ${erroConsumo.message}`); 
      }

      const idConsumo = consumoCriado.id_consumo;
      
      if(itens && itens.length > 0){
        const itensParaTransferir = itens.map((item) => ({
          id_consumo: idConsumo,
          id_alimento: item.id_alimento,
          quantidade_g: item.quantidade_g,
        }));

        const { error: erroItens } = await supabase
          .from('item_consumido')
          .insert(itensParaTransferir);
        
        if (erroItens) {
          await supabase.from('consumo').delete().eq('id_consumo', idConsumo);
          throw new BadRequestException(`Erro ao salvar os itens consumidos: ${erroItens.message}`)
        }
      }
      return{
        ...consumoCriado,
        itens: itens || [],
      }
  }
}
