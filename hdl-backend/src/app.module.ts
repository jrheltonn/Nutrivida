import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsuarioModule } from './usuarios/usuario.module.js';
<<<<<<< HEAD
import { ConsultaModule } from './consulta/consulta.module.js';
=======
import { AuthModule } from './usuarios/auth/auth/auth.module.js';

>>>>>>> 47a7572565e5276faa4c04d3f25a9f4ae0782a39

export const { ObserveModule, ObserveInstrument } = createObserveModule();


@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
<<<<<<< HEAD
    /*ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'hdl-backend',
    }),*/
    UsuarioModule,
    ConsultaModule,
=======
    ConfigModule.forRoot(),
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'hdl-backend', 
    }),

    UsuarioModule, AuthModule,
>>>>>>> 47a7572565e5276faa4c04d3f25a9f4ae0782a39
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
