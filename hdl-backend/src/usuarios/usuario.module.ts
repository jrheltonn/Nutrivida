import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { CadastroController } from '../usuarios/auth/cadastro.controller.js';
import { UsuarioBuilderCadastro } from './auth/UsuarioBuilder.service.js';
import { AuthModule } from './auth/auth/auth.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
    imports: [AuthModule],
    controllers: [CadastroController],
    providers: [UsuarioBuilderCadastro]
})
export class UsuarioModule {}
