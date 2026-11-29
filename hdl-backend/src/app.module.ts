import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsuarioModule } from './usuarios/usuario.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ConsultaModule } from './consulta/consulta.module.js';
import { AlimentoModule } from './alimento/alimento.module.js';
import { SupabaseModule } from './supabase/supabase.module.js';
import { GastoEnergeticoModule } from './gasto-energetico/gasto-energetico.module.js';
import { DietaModule } from './dieta/dieta.module.js';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth/auth.guard.js';
import { RolesGuard } from './auth/roles.guard.js';
import { AccessModule } from './auth/acess.module.js';
import { ConsumoModule } from './consumo/consumo.module.js';
import { DocumentosModule } from './documentos/documentos.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ConfigModule.forRoot(),
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'hdl-backend',
    }),

    SupabaseModule,
    AccessModule,
    UsuarioModule,
    AuthModule,
    ConsultaModule,
    AlimentoModule,
    GastoEnergeticoModule,
    DietaModule,
    ConsumoModule,
    DocumentosModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // Autorização global
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}
