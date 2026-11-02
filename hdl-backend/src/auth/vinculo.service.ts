import { ForbiddenException, Injectable } from '@nestjs/common';
import { CRUDUsuario } from '../usuarios/crud-usuarios.service.js';
import { UsuarioAutenticado } from './auth.types.js';

// - nutricionista: só consegue acessar os dados dos pacientes vinculados a ele/ela 
// - paciente: só consegue acessar os próprios dados
@Injectable()
export class VinculoService {
    constructor(private readonly crudUsuario: CRUDUsuario) {}

    async nutricionistaAtendePaciente(nutricionistaId: string, pacienteId: string): Promise<boolean> {
        const resultado = (await this.crudUsuario.readPaciente(pacienteId)) as any[];
        return resultado?.[0]?.uuid_nutricionista === nutricionistaId;
    }

    // Apenas o nutricionista responsável pelo paciente (ex.: criar/alterar dieta, calcular gasto)
    async garantirNutricionistaDoPaciente(user: UsuarioAutenticado, pacienteId: string): Promise<void> {
        if (user?.roles?.includes('nutricionista') && (await this.nutricionistaAtendePaciente(user.id, pacienteId))) {
            return;
        }
        throw new ForbiddenException('Você não tem acesso aos dados deste paciente');
    }

    // Nutricionista responsável OU o próprio paciente (ex.: visualizar dieta)
    async garantirAcessoAoPaciente(user: UsuarioAutenticado, pacienteId: string): Promise<void> {
        if (user?.roles?.includes('paciente') && user.id === pacienteId) {
            return;
        }
        await this.garantirNutricionistaDoPaciente(user, pacienteId);
    }
}
