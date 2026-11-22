import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  private readonly client: SupabaseClient;

  constructor(private readonly configService: ConfigService) {
    const url = this.configService.get<string>('SUPABASE_URL');
    const secretKey =
      this.configService.get<string>('SUPABASE_SECRET_KEY') ??
      this.configService.get<string>('SUPABASE_SERVICE_ROLE_KEY');
    const key = secretKey ?? this.configService.get<string>('SUPABASE_KEY');

    if (!url || !key) {
      throw new Error('SUPABASE_URL ou SUPABASE_KEY não configurada');
    }
    if (key.startsWith('sb_publishable_')) {
      throw new Error(
        'SUPABASE_SECRET_KEY é obrigatória no backend para operações protegidas por RLS.',
      );
    }
    if (key.startsWith('eyJ')) {
      const payloadSegment = key.split('.')[1];
      if (payloadSegment) {
        const base64 = payloadSegment.replace(/-/g, '+').replace(/_/g, '/');
        const padded = base64.padEnd(
          Math.ceil(base64.length / 4) * 4,
          '=',
        );
        try {
          const payload = JSON.parse(
            Buffer.from(padded, 'base64').toString('utf8'),
          ) as { role?: string };
          if (payload.role !== 'service_role') {
            throw new Error(
              'SUPABASE_SECRET_KEY é obrigatória no backend para operações protegidas por RLS.',
            );
          }
        } catch (error) {
          if (
            error instanceof Error &&
            error.message.includes('SUPABASE_SECRET_KEY')
          ) {
            throw error;
          }
        }
      }
    }

    this.client = createClient(url, key);
  }

  getClient(): SupabaseClient {
    return this.client;
  }
}