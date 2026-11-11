import { Module } from '@nestjs/common';
import { DietaController } from './dieta.controller.js';
import { DietaService } from './dieta.service.js';
import { SupabaseModule } from '../supabase/supabase.module.js';

@Module({
  imports: [SupabaseModule],
  controllers: [DietaController],
  providers: [DietaService],
})
export class DietaModule {}
