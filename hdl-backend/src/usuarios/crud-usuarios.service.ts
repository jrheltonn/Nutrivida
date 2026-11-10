// esta classe implementa CRUDInterface, com objetivo de fazer operacoes de usuarios no banco de dados

import { CRUDInterface } from "../database/crud.interface.js";
import { Usuario } from "./entities/usuario.entity.js";
import { CadastroDto } from "../auth/DTOs/cadastroDto.js";
import { LoginDto } from "../auth/DTOs/LoginDto.js";
import { v4 as uuidv4 } from 'uuid';
import { Injectable, NotFoundException } from "@nestjs/common";
import { CadastroNutricionistaDto } from "../auth/DTOs/cadastroNutriDto.js";
import { SupabaseService } from "../supabase/supabase.service.js";
import { CadastroPacienteDto } from "../auth/DTOs/cadastroPacienteDTO.js";

 
@Injectable()
export class CRUDUsuario implements CRUDInterface<Usuario> {

    constructor(private readonly supabaseService: SupabaseService) {}

    async create(dto: CadastroDto): Promise<string>{ // vai ser usado apenas para criar o registro do novo usuario no banco de dados
        dto.uuid = uuidv4();
        const { error } = await this.supabaseService
            .getClient()
            .from('usuario')
            .insert({ uuid: dto.uuid, nome: dto.nome,
                    email: dto.email, senha_hash: dto.senha
            });

        if (error) {
            console.error(`Erro ao criar usuário no banco de dados: ${error}`);
            throw error;
        }

        return dto.uuid;

    }

    async read(dto: LoginDto): Promise<{}[]>  {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('usuario')
            .select('uuid, nome, email, senha_hash, telefone, foto')
            .eq('email', dto.email)
            .limit(1);

        if (error) {
            console.error(`Erro ao ler usuário do banco de dados: ${error}`);
            throw error;
        }

        if (!data) {
            throw new NotFoundException('Usuário não encontrado');
        }

        return data as {}[];
    }

    update(id: string, data: CadastroDto): Promise<Usuario> { // vai ser usado quando o usuario quiser modificar algum dado do seu perfil
        return new Promise<Usuario>((resolve, reject) => {
        })
    }

    // remove o usuário; paciente/nutricionista/medicao_corporal caem junto por causa do ON DELETE CASCADE.
    // usado, por exemplo, para desfazer um cadastro que falhou no meio do caminho
    async delete(id: string): Promise<void> {
        const { error } = await this.supabaseService
            .getClient()
            .from('usuario')
            .delete()
            .eq('uuid', id);

        if (error) {
            console.error('Erro ao remover usuário do banco de dados:', error);
            throw error;
        }
    }

    async createNutri(dto: CadastroNutricionistaDto): Promise<string> {
        const { error } = await this.supabaseService
            .getClient()
            .from('nutricionista')
            .insert({uuid: dto.uuid, crn: dto.crn});

        if (error) {
            console.error(`Erro ao criar nutricionista no banco de dados: ${error}`);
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
            console.error(`Erro ao ler nutricionista do banco: ${error}`);
            throw error;
        }

        if (!data)
            throw new NotFoundException('Nutricionista não encontrado');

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
            console.error(`Erro ao ler nutricionista do banco: ${error}`);
            throw error;
        }

        if (!data)
            throw new NotFoundException('Nutricionista não encontrado');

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
            console.error(`Erro ao ler usuário do banco de dados: ${error}`);
            throw error;
        }

        if (!data) {
            throw new NotFoundException('Usuário não encontrado');
        }

        return data as {}[];
    }

    async createPaciente(dto: CadastroPacienteDto, uuid_nutri: string): Promise<string> {
        const { error } = await this.supabaseService
            .getClient()
            .from('paciente')
            // MODO MÍNIMO: só colunas que existem em qualquer versão do banco (uuid, uuid_nutricionista, meta).
            // data de nascimento, restrições, preferências e medidas NÃO são gravadas por enquanto.
            .insert({ uuid: dto.uuid, uuid_nutricionista: uuid_nutri, meta: dto.meta });

        if (error) {
            console.error('Erro ao criar paciente no banco de dados:', error);
            throw error;
        }

        return dto.uuid;
    }

    // grava a primeira medição do paciente (antes essas medidas eram validadas e depois descartadas)
    async createMedicao(dto: CadastroPacienteDto): Promise<void> {
        // data de hoje no fuso de Brasília (toISOString usa UTC e viraria "amanhã" depois das 21h)
        const hoje = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });

        const { error } = await this.supabaseService
            .getClient()
            .from('medicao_corporal')
            .insert({
                uuid_paciente: dto.uuid,
                data_medicao: hoje,
                peso_kg: dto.peso_kg,
                altura_cm: dto.altura_cm,
                cintura_cm: dto.cintura_cm,
                quadril_cm: dto.quadril_cm,
                gordura_percentual: dto.gordura_percentual,
            });

        if (error) {
            console.error('Erro ao criar medição corporal no banco de dados:', error);
            throw error;
        }
    }

    async readPaciente(uuid: string): Promise<{}[]> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('paciente')
            .select('uuid, uuid_nutricionista, meta, data_nascimento, preferencias, restricoes')
            .eq('uuid', uuid)
            .limit(1);

        if (error) {
            console.error(`Erro ao ler paciente do banco de dados: ${error}`);
            throw error;
        }

        if (!data) {
            throw new NotFoundException('Paciente não encontrado');
        }

        return data as {}[];
    }
}