import { Module } from '@nestjs/common';
import { ConsumoService } from './consumo.service.js';
import { ConsumoController } from './consumo.controller.js';
import { SupabaseModule } from '../supabase/supabase.module.js';

@Module({
  imports: [SupabaseModule],
  controllers: [ConsumoController],
  providers: [ConsumoService],
})
export class ConsumoModule {}
