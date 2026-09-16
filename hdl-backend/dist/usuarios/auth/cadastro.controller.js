var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Post, Render } from '@nestjs/common';
import { UsuarioDto } from '../UsuarioDto.js';
import { UsuarioBuilderCadastro } from './UsuarioBuilder.service.js';
let CadastroController = class CadastroController {
    usuarioBuilder;
    constructor(usuarioBuilder) {
        this.usuarioBuilder = usuarioBuilder;
    }
    getUsuarioCadastro(formData) {
        this.usuarioBuilder.buildUsuario(formData);
    }
    getNutricionistaCadastro(crn) {
        this.usuarioBuilder.buildNutricionista(crn);
        const usuario = this.usuarioBuilder.getUsuario();
        console.log('Nome: %s\n', usuario.getNome());
        console.log('Email: %s\n', usuario.getEmail());
        console.log('UUID: %s\n', usuario.getUuid());
        console.log('CRN: %s\n', usuario.getPerfilNutricionista().getCrn());
        return 'Cadastro efetuado com sucesso!';
    }
};
__decorate([
    Post('nutricionista'),
    Render('teste_cadastro_nutri'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [UsuarioDto]),
    __metadata("design:returntype", void 0)
], CadastroController.prototype, "getUsuarioCadastro", null);
__decorate([
    Post('fim_cadastro'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CadastroController.prototype, "getNutricionistaCadastro", null);
CadastroController = __decorate([
    Controller('cadastro'),
    __metadata("design:paramtypes", [UsuarioBuilderCadastro])
], CadastroController);
export { CadastroController };
//# sourceMappingURL=cadastro.controller.js.map