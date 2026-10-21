import { Module } from '@nestjs/common';
import { jwtConstants } from './constants.js';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { CRUDUsuario } from '../usuarios/crud-usuarios.service.js';
import { UsuarioBuilder } from '../usuarios/usuario-builder.service.js';


@Module({
  imports: [
    JwtModule.register({
    global: true,
    secret: 'secretJWT', // substituir por jwtConstants.secret para usar a chave do arquivo constants.ts
    signOptions: { expiresIn: '600s' }, // tempo de expiração do token
  })], 
  controllers: [AuthController],
  providers: [AuthService, CRUDUsuario, UsuarioBuilder],
  exports: [AuthService],
})
export class AuthModule {}
