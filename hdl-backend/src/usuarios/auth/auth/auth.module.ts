import { Module } from '@nestjs/common';
import { jwtConstants } from './constants.js';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';


@Module({
  imports: [
    JwtModule.register({
    global: true,
    secret: jwtConstants.secret, // chave secreta para assinar o token,
    signOptions: { expiresIn: '600s' }, // tempo de expiração do token
  })], 
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
