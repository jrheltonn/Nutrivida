// esta classe implementa CRUDInterface, com objetivo de fazer operacoes de usuarios no banco de dados

import { CRUDInterface } from "../database/crud.interface.js";
import { Usuario } from "./entities/usuario.entity.js";
import { CadastroDto } from "../auth/DTOs/cadastroDto.js";
import { LoginDto } from "../auth/DTOs/LoginDto.js";
import { v4 as uuidv4 } from 'uuid';
import { Injectable, NotFoundException } from "@nestjs/common";
import { CadastroNutricionistaDto } from "../auth/DTOs/cadastroNutriDto.js";
import { CadastroPacienteDto } from "../auth/DTOs/cadastroPacienteDto.js";
import { SupabaseService } from "../supabase/supabase.service.js";

 
@Injectable()
export class CRUDUsuario implements CRUDInterface<Usuario> {

// Obs: toda operacao que precise de dados de nutricionista/paciente/responsavel deverah delegar a tarefa ao respectivo CRUD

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

    delete(id: string): Promise<void> { // unicamente utilizado para remover 
        return new Promise<void>((resolve, reject) => {
            // o delete vai pegar um dado id e simplesmente dar um DROP no SQL, em geral bem simples
        })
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

    async readPaciente(uuid: string): Promise<{}[]> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('paciente')
            .select('uuid, uuid_nutricionista, meta, data_nascimento')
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

    async createPaciente(uuid: string, uuidNutri: string, meta: string, data_nascimento: string) {
        const { error } = await this.supabaseService.getClient()
        .from('paciente')
        .insert({ uuid, uuid_nutricionista: uuidNutri, meta, data_nascimento });
        if (error) throw error;
    }

    async createMedicao(uuid: string, d: CadastroPacienteDto) {
        const { error } = await this.supabaseService.getClient()
        .from('medicao_corporal')
        .insert({
        uuid_paciente: uuid,
        data_medicao: new Date().toISOString().slice(0, 10),
        peso_kg: d.peso_kg, altura_cm: d.altura_cm,
        cintura_cm: d.cintura_cm, quadril_cm: d.quadril_cm,
        });
        if (error) throw error;
    }

    async vincularRestricoes(uuid: string, nomes: string[]) {
        if (!nomes?.length) return;
        const client = this.supabaseService.getClient();
        const { data, error } = await client.from('restricao').select('id_restricao').in('nome', nomes);
        if (error) throw error;
        const linhas = (data ?? []).map((r) => ({ uuid_paciente: uuid, id_restricao: r.id_restricao }));
        const { error: err2 } = await client.from('paciente_restricao').insert(linhas);
        if (err2) throw err2;
    }
}