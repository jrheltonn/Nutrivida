import { Module } from '@nestjs/common';
import { jwtConstants } from './constants.js';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { CRUDUsuario } from '../usuarios/crud-usuarios.service.js';
import { UsuarioBuilder } from '../usuarios/usuario-builder.service.js';
import { SupabaseService } from '../supabase/supabase.service.js';
import { SupabaseModule } from '../supabase/supabase.module.js';

@Module({
  imports: [
    SupabaseModule,
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '7d' }, // tempo de expiração do token
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, CRUDUsuario, UsuarioBuilder],
  exports: [AuthService],
})
export class AuthModule {}
