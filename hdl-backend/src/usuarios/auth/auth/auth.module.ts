import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

@Module({
  //import: [JwtModule.register({
  // global: true,
  // secret: jwtConstants.secret, // chave secreta para assinar o token,
  // signOptions: { expiresIn: '60s' }, // tempo de expiração do token
  //})], 
  imports: [AuthModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
