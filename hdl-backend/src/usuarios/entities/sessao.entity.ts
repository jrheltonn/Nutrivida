import { Usuario } from "./usuario.entity.js";

export class Sessao {
    acess_token: string;
    refresh_token: string;
    user: Usuario;
    message: string;
}