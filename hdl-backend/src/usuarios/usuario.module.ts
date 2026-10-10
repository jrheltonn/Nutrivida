import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { CadastroController } from './cadastro-login/cadastro.controller.js';
import { UsuarioBuilderCadastro } from './cadastro-login/usuario-builder.service.js';
import { AuthModule } from './cadastro-login/auth/auth.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
    imports: [AuthModule],
    controllers: [CadastroController],
    providers: [UsuarioBuilderCadastro]
})
export class UsuarioModule {}
