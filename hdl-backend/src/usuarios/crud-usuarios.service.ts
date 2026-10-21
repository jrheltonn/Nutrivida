// esta classe implementa CRUDInterface, com objetivo de fazer operacoes de usuarios no banco de dados

import { CRUDInterface } from "../database/crud.interface.js";
import { Usuario } from "./entities/usuario.entity.js";
import { CadastroDto } from "../auth/DTOs/cadastroDto.js";
import { LoginDto } from "../auth/DTOs/LoginDto.js";
import { db } from '../database/db.js'
import { InsertResult } from "kysely";
import { v4 as uuidv4 } from 'uuid';
import { Injectable } from "@nestjs/common";
import { CadastroNutricionistaDto } from "../auth/DTOs/cadastroNutriDto.js";

 
@Injectable()
export class CRUDUsuario implements CRUDInterface<Usuario> {

// Obs: toda operacao que precise de dados de nutricionista/paciente/responsavel deverah delegar a tarefa ao respectivo CRUD

    async create(data: CadastroDto): Promise<InsertResult[]>{ // vai ser usado apenas para criar o registro do novo usuario no banco de dados
        const result = await db.insertInto('usuario')
            .values({
                uuid: data.uuid,
                nome: data.nome,
                email: data.email,
                senha_hash: data.senha
            }).execute();

        return result;
    }

    async read(data: LoginDto): Promise<{}[]> { // vai ser usado apenas no inicio da sessao para montar o objeto usuario com o builder
        let result;

        result = await db.selectFrom('usuario')
                .select([
                    'uuid',
                    'nome',
                    'email',
                    'senha_hash as senhaHash',
                ])
                .where('email', '=', data.email)
                .execute();

        return result;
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

    async createNutri(data: CadastroNutricionistaDto): Promise<InsertResult[]> {
        const result = await db.insertInto('nutricionista')
            .values({
                uuid: data.uuid,
                crn: data.crn
            })
            .execute();

        return result;
    }

    async readNutri(data: string): Promise<{}[]> {
        const result = await db.selectFrom('nutricionista')
            .selectAll()
            .where('uuid', '=', data)
            .execute();

        return result;
    }

    async readById(uuid: string): Promise<{}[]> {
        const result = await db.selectFrom('usuario')
            .selectAll()
            .where('uuid', '=', uuid)
            .execute();
        return result;
    }

        async readPaciente(uuid: string): Promise<{}[]> {
        const result = await db.selectFrom('paciente')
            .selectAll()
            .where('uuid', '=', uuid)
            .execute();
        return result;
    }
}