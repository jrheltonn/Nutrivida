import { Test, TestingModule } from '@nestjs/testing';
import { ConsultaService } from './consulta.service.js';

describe('ConsultaService', () => {
    let service: ConsultaService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({

            providers: [ConsultaService],

        }).compile();

        service = module.get<ConsultaService>(ConsultaService);
    });

    it('consegue criar uma instancia de consulta service', () => {
        expect(service).toBeDefined();
    });
});
