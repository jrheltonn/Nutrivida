// esta classe implementa CRUDInterface, com objetivo de fazer operacoes de usuarios no banco de dados

import { CRUDInterface } from "../../database/crud.interface.js";
import { Usuario } from "../usuario.entity.js";
import { CadastroDto } from "./auth/DTOs/cadastroDto.js";

export class CRUDUsuario implements CRUDInterface<Usuario> {

    
    create(data: CadastroDto): Promise<Usuario> {
        return new Promise<Usuario>((resolve, reject) => {
            
        })
    }
    read(id: string): Promise<Usuario> {
        return new Promise<Usuario>((resolve, reject) => {

        })
    }
    update(id: string, data: CadastroDto): Promise<Usuario> {
        return new Promise<Usuario>((resolve, reject) => {
            
        })
    }
    delete(id: string): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            
        })
    }
}