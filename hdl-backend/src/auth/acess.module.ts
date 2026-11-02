import { Global, Module } from '@nestjs/common';
import { SupabaseModule } from '../supabase/supabase.module.js';
import { CRUDUsuario } from '../usuarios/crud-usuarios.service.js';
import { VinculoService } from './vinculo.service.js';


// Global para que qualquer controller possa injetar VinculoService sem importar o módulo
@Global()
@Module({
    imports: [SupabaseModule],
    providers: [CRUDUsuario, VinculoService],
    exports: [VinculoService],
})
export class AccessModule {}
