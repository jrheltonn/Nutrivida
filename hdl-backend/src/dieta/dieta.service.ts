import { Injectable } from "@nestjs/common";
import { CreateDietaDto } from "./dto/create-dieta.dto.js";
import { DietFactory } from "./factories/dieta.factory.js";
import { Dieta } from "./entities/dieta.entity.js";
import { UpdateDietaDto } from "./dto/update-dieta.dto.js";
import { DiaDietaFactory } from "./factories/diadieta.factory.js";

@Injectable()
export class DietaService {
        create(dto: CreateDietaDto, pacienteId: string) : Dieta {
                const dieta = DietFactory.create(dto, pacienteId); // throw error se o dto estiver malformado?
                // adicionar na database
                return dieta;
        }

        async findById(id: string) : Promise<Dieta|null> {
                // procurar na database por id
                return null; // placeholder
        }

        async findAll(pacienteId: string) : Promise<Dieta[]> {
                // procurar na database por id do paciente
                return [];
        }

        async updateMetadados(id: string, dto: UpdateDietaDto) : Promise<Dieta|null>{
                // encontrar por id a dieta
                let dieta : Dieta | null = await this.findById(id);
                if (dieta === null) return null;
                Object.assign(dieta, dto);
                // atualizar na database
                return dieta;
        }

        async remove(id: string) : Promise<void> {
                // deletar a correspondente ou lançar erro se nao encontrada
                return;
        }

        async replace(id: string, dto: CreateDietaDto) : Promise<Dieta|null>{
              let dieta : Dieta | null = await this.findById(id);
              if (dieta === null) return null;
              dieta.nome = dto.nome;
              dieta.dias = dieta.dias.map(dia => DiaDietaFactory.create(dia, dieta.id));
              // atualizar na database
              return dieta;
        }

}