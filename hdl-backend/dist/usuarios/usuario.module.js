var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { CadastroController } from '../usuarios/auth/cadastro.controller.js';
import { UsuarioBuilderCadastro } from './auth/UsuarioBuilder.service.js';
export const { ObserveModule, ObserveInstrument } = createObserveModule();
let UsuarioModule = class UsuarioModule {
};
UsuarioModule = __decorate([
    Module({
        controllers: [CadastroController],
        providers: [UsuarioBuilderCadastro]
    })
], UsuarioModule);
export { UsuarioModule };
//# sourceMappingURL=usuario.module.js.map