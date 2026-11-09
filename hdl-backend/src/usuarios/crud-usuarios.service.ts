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
import { UpdateUsuarioDto } from "../auth/DTOs/updateUsuarioDto.js";
import { UpdatePacienteDto } from "../auth/DTOs/updatePacienteDto.js";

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

    async update(dto: UpdateUsuarioDto): Promise<{}[]> { // vai ser usado quando o usuario quiser modificar algum dado do seu perfil
        const { data, error} = await this.supabaseService
            .getClient()
            .from('usuario')
            .update( {  nome: dto.nome, senha_hash: dto.senha,
                        telefone: dto.telefone, foto: dto.foto
            })
            .eq('uuid', dto.uuid)
            .select()

        if (error) {
            throw error;
        }

        if (!data) {
            throw new NotFoundException();
        }
        
        return data as {}[];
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

    async createPaciente(dto: CadastroPacienteDto, uuid_nutri: string): Promise<string> {
        const { error } = await this.supabaseService
            .getClient()
            .from('paciente')
            .insert({uuid: dto.uuid, uuid_nutricionista: uuid_nutri, meta: dto.meta,
                    data_nascimento: dto.data_nascimento, preferencias: dto.preferencias,
                    restricoes: dto.restricoes, primeiro_acesso: dto.primeiro_acesso
            })

        if (error) {
            console.error(`Erro ao criar paciente no banco de dados: ${error}`);
            throw error;
        }

        return dto.uuid;
    }

    async readPaciente(uuid: string): Promise<{}[]> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('paciente')
            .select('uuid, uuid_nutricionista, meta, data_nascimento, preferencias, restricoes, primeiro_acesso')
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

    async updatePaciente(dto: UpdatePacienteDto): Promise<{}[]> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('paciente')
            .update({meta: dto.meta, data_nascimento: dto.data_nascimento,
                    preferencias: dto.preferencias, restricoes: dto.restricoes,
                    primeiro_acesso: dto.primeiro_acesso})
            .eq('uuid', dto.uuid)
            .select()

        if (error) {
            throw error;
        }

        if (!data) {
            throw new NotFoundException();
        }

        return data as {}[]
    }
}