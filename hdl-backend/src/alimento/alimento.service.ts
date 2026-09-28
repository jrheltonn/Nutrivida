import { Injectable } from '@nestjs/common';
import { CreateAlimentoDto } from './dto/create-alimento.dto.js';
import { Alimento } from './entities/alimento.entity.js';

//As funções abaixo são apenas para fins de teste e não devem ser usadas em produção. Elas não possuem persistência de dados e os alimentos são armazenados apenas em memória.

@Injectable()
export class AlimentoService {
  private alimentos: Alimento[] = [];

  findAll(): Promise<Alimento[]|null> {
    //Returns all alimentos';
    return Promise.resolve(this.alimentos);
  }

  search(descricao: string): Promise<Alimento[]|null> {
    //Returns all alimentos that match the given description';
    return Promise.resolve(this.alimentos.filter(alimento => alimento.descricao.toLocaleLowerCase().includes(descricao.toLowerCase())));
  }

  findOne(id: number): Promise<Alimento|null> {
    //Return a alimento with the given id or null if not found';
    return Promise.resolve(this.alimentos.find(alimento => alimento.numero_alimento === id) || null);
  }
}
