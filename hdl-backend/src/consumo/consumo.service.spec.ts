import { Test, TestingModule } from '@nestjs/testing';
import { ConsumoService } from './consumo.service.js';
import { SupabaseService } from '../supabase/supabase.service.js';

describe('ConsumoService', () => {
  let service: ConsumoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ConsumoService,
        {
          provide: SupabaseService,
          useValue: {
            getClient: vi.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ConsumoService>(ConsumoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
