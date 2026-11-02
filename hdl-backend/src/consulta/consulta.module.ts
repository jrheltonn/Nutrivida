import { Module } from '@nestjs/common';
import { ConsultaService } from './consulta.service.js';
import { ConsultaController } from './consulta.controller.js';
import { SupabaseModule } from '../supabase/supabase.module.js';

@Module({
  imports: [SupabaseModule],
  controllers: [ConsultaController],
  providers: [ConsultaService],
})
export class ConsultaModule {}
