var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from "@nestjs/common";
import { PerfilNutricionista } from "../nutricionista/PerfilNutricionista.js";
import { PerfilPaciente } from "../paciente/PerfilPaciente.js";
import { Usuario } from "../Usuario.js";
import { v4 as uuidv4 } from 'uuid';
let UsuarioBuilderCadastro = class UsuarioBuilderCadastro {
    usuarioFinal;
    buildUsuario(usuarioDto) {
        let idUsuario = uuidv4();
        this.usuarioFinal = new Usuario(idUsuario, usuarioDto.nome, usuarioDto.email, usuarioDto.senha);
    }
    buildNutricionista(crn) {
        const perfilNutricionista = new PerfilNutricionista(this.usuarioFinal.getUuid(), crn);
        this.usuarioFinal.setPerfilNutricionista(perfilNutricionista);
    }
    buildPaciente(usuario) {
        const perfilPaciente = new PerfilPaciente();
        return false;
    }
    buildResponsavel(usuario) {
        return false;
    }
    getUsuario() {
        return this.usuarioFinal;
    }
};
UsuarioBuilderCadastro = __decorate([
    Injectable()
], UsuarioBuilderCadastro);
export { UsuarioBuilderCadastro };
//# sourceMappingURL=UsuarioBuilder.service.js.map