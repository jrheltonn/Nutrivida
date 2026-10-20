import { Module } from '@nestjs/common';
import { jwtConstants } from './constants.js';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { CRUDUsuario } from '../usuarios/crud-usuarios.service.js';
import { SupabaseModule } from '../supabase/supabase.module.js';
import { SupabaseService } from '../supabase/supabase.service.js';


@Module({
  imports: [
    JwtModule.register({
    global: true,
    secret: 'secretJWT', // substituir por jwtConstants.secret para usar a chave do arquivo constants.ts
    signOptions: { expiresIn: '600s' }, // tempo de expiração do token
  }),
    SupabaseModule], 
  controllers: [AuthController],
  providers: [AuthService, CRUDUsuario],
  exports: [AuthService],
})
export class AuthModule {}
