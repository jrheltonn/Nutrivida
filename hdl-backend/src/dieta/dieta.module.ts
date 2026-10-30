import { Module } from "@nestjs/common";
import { DietaController } from "./dieta.controller.js";
import { DietaService } from "./dieta.service.js";

@Module({
  controllers: [DietaController],
  providers: [DietaService],
})
export class DietaModule {}