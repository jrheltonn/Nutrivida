export type Papel = 'nutricionista' | 'paciente';

// Payload do JWT 
export interface UsuarioAutenticado {
    id: string;
    name: string;
    email: string;
    roles: Papel[];
}
