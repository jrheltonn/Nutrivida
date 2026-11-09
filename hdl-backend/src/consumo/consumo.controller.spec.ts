import { Test, TestingModule } from '@nestjs/testing';
import { ConsumoController } from './consumo.controller.js';
import { ConsumoService } from './consumo.service.js';

describe('ConsumoController', () => {
  let controller: ConsumoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConsumoController],
      providers: [ConsumoService],
    }).compile();

    controller = module.get<ConsumoController>(ConsumoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
