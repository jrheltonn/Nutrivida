export type Papel = 'nutricionista' | 'paciente';

// Payload do JWT (ver AuthService.signin) disponível em request.user
export interface UsuarioAutenticado {
    id: string;
    name: string;
    email: string;
    roles: Papel[];
}
