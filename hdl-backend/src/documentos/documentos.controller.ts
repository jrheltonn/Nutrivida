import {
  Controller,
  Get,
  Delete,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import type {} from 'multer';

import { FileInterceptor } from '@nestjs/platform-express';

import { DocumentosService } from './documentos.service.js';
import { VinculoService } from '../auth/vinculo.service.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('documentos')
export class DocumentosController {
  constructor(
    private readonly documentosService: DocumentosService,
    private readonly vinculoService: VinculoService,
  ) {}

  @Roles('nutricionista')
  @Post(':uuidPaciente')
  @UseInterceptors(
    FileInterceptor('arquivo', {
      limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
      },
    }),
  )
  async upload(
    @Param('uuidPaciente', ParseUUIDPipe)
    uuidPaciente: string,

    @UploadedFile()
    arquivo: Express.Multer.File,

    @Req() req: any,
  ) {
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      uuidPaciente,
    );

    return this.documentosService.upload(uuidPaciente, arquivo);
  }
  @Roles('nutricionista', 'paciente')
  @Get(':uuidPaciente')
  async listar(
    @Param('uuidPaciente', ParseUUIDPipe)
    uuidPaciente: string,
    @Req() req: any,
  ) {
    await this.vinculoService.garantirAcessoAoPaciente(req.user, uuidPaciente);
    return this.documentosService.listar(uuidPaciente);
  }

  @Roles('nutricionista', 'paciente')
  @Get(':uuidPaciente/:uuidDocumento/download')
  async download(
    @Param('uuidPaciente', ParseUUIDPipe)
    uuidPaciente: string,
    @Param('uuidDocumento', ParseUUIDPipe)
    uuidDocumento: string,
    @Req() req: any,
  ) {
    await this.vinculoService.garantirAcessoAoPaciente(req.user, uuidPaciente);

    return this.documentosService.download(uuidPaciente, uuidDocumento);
  }

  @Roles('nutricionista')
  @Delete(':uuidPaciente/:uuidDocumento')
  async excluir(
    @Param('uuidPaciente', ParseUUIDPipe)
    uuidPaciente: string,
    @Param('uuidDocumento', ParseUUIDPipe)
    uuidDocumento: string,
    @Req() req: any,
  ) {
    await this.vinculoService.garantirNutricionistaDoPaciente(
      req.user,
      uuidPaciente,
    );

    return this.documentosService.excluir(uuidPaciente, uuidDocumento);
  }
}
