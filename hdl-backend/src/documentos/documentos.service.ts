import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';

import { randomUUID } from 'node:crypto';
import { SupabaseService } from '../supabase/supabase.service.js';
import type {} from 'multer';

@Injectable()
export class DocumentosService {
  private readonly bucket = 'documentos-pacientes';

  private readonly logger = new Logger(DocumentosService.name);

  constructor(private readonly supabaseService: SupabaseService) {}

  async upload(uuidPaciente: string, arquivo: Express.Multer.File) {
    // Verificar se o arquivo foi enviado
    if (!arquivo || !arquivo.buffer) {
      throw new BadRequestException('Nenhum arquivo enviado.');
    }

    // Validar o formato
    if (arquivo.mimetype !== 'application/pdf') {
      throw new BadRequestException('Apenas arquivos PDF são permitidos.');
    }

    // Verificar a assinatura inicial do PDF
    if (arquivo.buffer.subarray(0, 5).toString() !== '%PDF-') {
      throw new BadRequestException('O arquivo enviado não é um PDF válido.');
    }

    // Validar o tamanho
    const limite = 5 * 1024 * 1024;
    if (arquivo.size > limite) {
      throw new BadRequestException('O arquivo deve possuir no máximo 5 MB.');
    }

    // Gerar o identificador do documento
    const uuidDocumento = randomUUID();
    const caminhoArquivo = `${uuidPaciente}/${uuidDocumento}.pdf`;
    const client = this.supabaseService.getClient();

    // Enviar o PDF ao Storage
    const { error: erroUpload } = await client.storage
      .from(this.bucket)
      .upload(caminhoArquivo, arquivo.buffer, {
        contentType: 'application/pdf',
        upsert: false,
      });

    if (erroUpload) {
      this.logger.error(erroUpload.message);
      throw new InternalServerErrorException('Erro ao armazenar o documento.');
    }

    // Salvar os metadados no banco
    const { data, error: erroBanco } = await client
      .from('documento_paciente')
      .insert({
        uuid: uuidDocumento,
        uuid_paciente: uuidPaciente,
        nome_arquivo: arquivo.originalname,
        caminho_arquivo: caminhoArquivo,
        tamanho_bytes: arquivo.size,
      })
      .select()
      .single();

    // Remover o arquivo caso o cadastro falhe
    if (erroBanco) {
      const { error: erroRemocao } = await client.storage
        .from(this.bucket)
        .remove([caminhoArquivo]);
      if (erroRemocao) {
        this.logger.error(erroRemocao.message);
      }
      this.logger.error(erroBanco.message);
      throw new InternalServerErrorException('Erro ao cadastrar o documento.');
    }

    return data;
  }
  async listar(uuidPaciente: string) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('documento_paciente')
      .select('*')
      .eq('uuid_paciente', uuidPaciente)
      .order('data_upload', { ascending: false });

    if (error) {
      this.logger.error(error.message);

      throw new InternalServerErrorException(
        'Erro ao listar os documentos do paciente.',
      );
    }

    return data ?? [];
  }
  private async buscarDocumento(uuidPaciente: string, uuidDocumento: string) {
    const { data, error } = await this.supabaseService
      .getClient()
      .from('documento_paciente')
      .select('*')
      .eq('uuid_paciente', uuidPaciente)
      .eq('uuid', uuidDocumento)
      .maybeSingle();

    if (error) {
      this.logger.error(error.message);

      throw new InternalServerErrorException('Erro ao buscar o documento.');
    }
    if (!data) {
      throw new NotFoundException('Documento não encontrado.');
    }
    return data;
  }
  async download(uuidPaciente: string, uuidDocumento: string) {
    const documento = await this.buscarDocumento(uuidPaciente, uuidDocumento);

    const { data, error } = await this.supabaseService
      .getClient()
      .storage.from(this.bucket)
      .createSignedUrl(documento.caminho_arquivo, 60, {
        download: documento.nome_arquivo,
      });
    if (error || !data) {
      this.logger.error(error?.message ?? 'URL não gerada.');

      throw new InternalServerErrorException(
        'Erro ao gerar o download do documento.',
      );
    }

    return {
      nome_arquivo: documento.nome_arquivo,
      url: data.signedUrl,
      expira_em: 60,
    };
  }
  async excluir(uuidPaciente: string, uuidDocumento: string) {
    const documento = await this.buscarDocumento(uuidPaciente, uuidDocumento);

    const client = this.supabaseService.getClient();

    // Excluir o arquivo do Storage
    const { error: erroStorage } = await client.storage
      .from(this.bucket)
      .remove([documento.caminho_arquivo]);

    if (erroStorage) {
      this.logger.error(erroStorage.message);

      throw new InternalServerErrorException(
        'Erro ao excluir o arquivo do armazenamento.',
      );
    }
    // Excluir o registro do banco de dados
    const { error: erroBanco } = await client
      .from('documento_paciente')
      .delete()
      .eq('uuid', uuidDocumento)
      .eq('uuid_paciente', uuidPaciente);

    if (erroBanco) {
      this.logger.error(erroBanco.message);
      throw new InternalServerErrorException(
        'Erro ao excluir o registro do documento.',
      );
    }

    return {
      mensagem: 'Documento excluído com sucesso.',
      uuid: uuidDocumento,
    };
  }
}
