import { Module } from '@nestjs/common';
import { SupabaseModule } from '../supabase/supabase.module.js';
import { GastoEnergeticoController } from './gasto-energetico.controller.js';
import { GastoEnergeticoService } from './gasto-energetico.service.js';

@Module({
  imports: [SupabaseModule],
  controllers: [GastoEnergeticoController],
  providers: [GastoEnergeticoService],
})
export class GastoEnergeticoModule {}
