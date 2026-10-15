import { Module } from '@nestjs/common';
import { AlimentoService } from './alimento.service.js';
import { AlimentoController } from './alimento.controller.js';
import { SupabaseModule } from '../supabase/supabase.module.js';

@Module({
  imports: [SupabaseModule],
  controllers: [AlimentoController],
  providers: [AlimentoService],
})
export class AlimentoModule {}
