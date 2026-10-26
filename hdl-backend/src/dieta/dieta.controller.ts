import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, Put, Req, UseGuards } from "@nestjs/common";
import { DietaService } from "./dieta.service.js";
import { CreateDietaDto } from "./dto/create-dieta.dto.js";
import { Dieta } from "./entities/dieta.entity.js";
import { UpdateDietaDto } from "./dto/update-dieta.dto.js";
import { Roles } from "../auth/decorators/roles.decorator.js";
import { AuthGuard } from "../auth/auth.guard.js";
import { RolesGuard } from "../auth/roles.guard.js";


@Controller('dietas')
export class DietaController {
        constructor(private readonly dietaService: DietaService) {}

        // @UseGuards(AuthGuard, RolesGuard)
        @Roles('nutricionista')
        @Post('paciente:pacienteId')
        async create (
                @Param('pacienteId') pacienteId: string,
                @Body() dto: CreateDietaDto, 
                @Req() req: any,
        ) : Promise<Dieta>
        {
                //autenticacao usando req
                return await this.dietaService.create(dto, pacienteId);
        }

        @Get(':id')
        async findById (
                @Param('id') id: string,
                @Req() req: any,
        ) : Promise<Dieta>
        {
                // autenticacao usando req
                const dieta = await this.dietaService.findById(id);
                if (dieta === null) throw new NotFoundException("Dieta não encontrada.");
                return dieta;
        }

        @Get('paciente:pacienteId')
        async findAll (
                @Param('pacienteId') pacienteId: string,
                @Req() req: any,
        ) : Promise<Dieta[]>
        {
                // autenticacao usando req
                return this.dietaService.findAll(pacienteId);
        }

        @Patch(':id') //metadados apenas
        async update(
                @Param('id') id: string,
                @Body() dto: UpdateDietaDto,
                @Req() req: any,
        ) : Promise<Dieta> {
                // autenticacao com rq
                const novaDieta = await this.dietaService.updateMetadados(id, dto);
                if (novaDieta === null) throw new NotFoundException("Dieta não encontrada.");
                return novaDieta;
        }

        @Put(':id')
        async replace(
                @Param('id') id: string,
                @Body() dto: CreateDietaDto,
                @Req() req: any
        ) : Promise<Dieta>
        {
                // autenticacao com rq
                const novaDieta = await this.dietaService.replace(id, dto);
                if (novaDieta === null) throw new NotFoundException("Dieta não encontrada.")
                return novaDieta;
        }

        @Delete(':id')
        async remove(
                @Param('id') id: string,
                @Req() req: any
        ) : Promise<void> {
                // autenticacao usando req
                const res = await this.dietaService.remove(id);
                if (res === null) throw new NotFoundException("Dieta não encontrada.");
                return;
        }

}