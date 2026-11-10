import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Query,
    Req,
} from '@nestjs/common';
import { ConsumoService } from './consumo.service.js';
import { CreateConsumoDto } from './dto/create-consumo.dto.js';
import { ListarConsumoQueryDto } from './dto/listar-consumo-query.dto.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('consumos')
export class ConsumoController {
    constructor(private readonly consumoService: ConsumoService) {}

    @Roles('paciente')
    @Post()
    create(@Body() dto: CreateConsumoDto, @Req() req: any) {
        return this.consumoService.create(req.user.id, dto);
    }

    @Roles('paciente')
    @Get()
    findByDate(@Query() query: ListarConsumoQueryDto, @Req() req: any) {
        return this.consumoService.findByDate(req.user.id, query.data);
    }

    @Roles('paciente')
    @Delete(':idConsumo/itens/:idAlimento')
    removeItem(
        @Param('idConsumo', ParseIntPipe) idConsumo: number,
        @Param('idAlimento', ParseIntPipe) idAlimento: number,
        @Req() req: any,
    ) {
        return this.consumoService.removeItem(req.user.id, idConsumo, idAlimento);
    }
}
