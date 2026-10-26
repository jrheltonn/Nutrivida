import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { CadastroController } from './cadastro.controller.js';
import { UsuarioBuilder } from './usuario-builder.service.js';
import { AuthModule } from '../auth/auth.module.js';
import { CRUDUsuario } from './crud-usuarios.service.js';
import { SupabaseModule } from '../supabase/supabase.module.js';
import { SupabaseService } from '../supabase/supabase.service.js';
import { ConfigService } from '@nestjs/config';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
    imports: [AuthModule, SupabaseModule],
    controllers: [CadastroController],
    providers: [UsuarioBuilder, CRUDUsuario, SupabaseService, ConfigService]
})
export class UsuarioModule {}
