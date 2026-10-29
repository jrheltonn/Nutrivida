import { Module } from "@nestjs/common";
import { DietaController } from "./dieta.controller.js";
import { DietaService } from "./dieta.service.js";
import { SupabaseClient } from "@supabase/supabase-js";

@Module({
  imports: [SupabaseClient],
  controllers: [DietaController],
  providers: [DietaService],
})
export class DietaModule {}