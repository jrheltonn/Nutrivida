// esta classe implementa CRUDInterface, com objetivo de fazer operacoes de usuarios no banco de dados

import { CRUDInterface } from "../../database/crud.interface.js";
import { Usuario } from "../usuario.entity.js";
import { CadastroDto } from "./auth/DTOs/cadastroDto.js";
import { LoginDto } from "./auth/DTOs/LoginDto.js";

export class CRUDUsuario implements CRUDInterface<Usuario> {

    // Obs: toda operacao que precise de dados de nutricionista/paciente/responsavel deverah delegar a tarefa ao respectivo CRUD

    create(data: CadastroDto): Promise<Usuario> { // vai ser usado apenas para criar o registro do novo usuario no banco de dados
        return new Promise<Usuario>((resolve, reject) => {
            // recebe o DTO e faz um insert no banco de dados 
            // ja retorna a promessa para iniciar a sessao??? (se sim, delegar para read?)
        })
    }

    read(data: LoginDto): Promise<Usuario> { // vai ser usado apenas no inicio da sessao para montar o objeto usuario com o builder
        return new Promise<Usuario>((resolve, reject) => {
            // primeiro fazemos uma query do banco de dados e recebemos uma Promise<<QueryResult<T>>
            // chamamos o UsuarioBuilder, que recebe essa query e transforma no modelo de Usuario basico
            // depois, avaliamos a existencia de um perfil de nutricionista/responsavel/paciente. Chamar os metodos e queries de construcao deles a depender de sua existencia
            // Com tudo isso feito, retornamos a promessa com o usuario completamente construido. A autorizacao serah delegada a outras funcoes com isso ja feito
            // Caso tiver erro em alguma parte, subir no reject a depender da necessidade
        })
    }

    update(id: string, data: CadastroDto): Promise<Usuario> { // vai ser usado quando o usuario quiser modificar algum dado do seu perfil
        return new Promise<Usuario>((resolve, reject) => {
            // o update, em teoria, eh identico ao create (ver como eles se modificariam dps). Tbm ja retorna o novo objeto criado para atualizacao instantanea da sessao, (delegar para read)
        })
    }

    delete(id: string): Promise<void> { // unicamente utilizado para remover 
        return new Promise<void>((resolve, reject) => {
            // o delete vai pegar um dado id e simplesmente dar um DROP no SQL, em geral bem simples
        })
    }
}