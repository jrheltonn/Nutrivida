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
    UsuarioModule, AuthModule, ConsultaModule, AlimentoModule, GastoEnergeticoModule, DietaModule,
  ],
  controllers: [AppController],
    providers: [
    AppService,
    // Autorização global, na ordem: 1) valida o JWT  2) confere @Roles. Rotas públicas usam @Public().
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}
