
// import { Test, TestingModule } from '@nestjs/testing';
// import { ConsultaController } from './consulta.controller.js';
// import { ConsultaService } from './consulta.service.js';
// import { AuthGuard } from '../auth/auth.guard.js';
// import { RolesGuard } from '../auth/roles.guard.js';

// describe('ConsultaController', () => {
//     let controller: ConsultaController;
//     let consultaServiceMock: Partial<ConsultaService>;

//     beforeEach(async () => {
//         consultaServiceMock = {};

//         const module: TestingModule = await Test.createTestingModule({
//             controllers: [ConsultaController],
//             providers: [
//                 {
//                     provide: ConsultaService,
//                     useValue: consultaServiceMock
//                 }
//             ],
//         })
//         .overrideGuard(AuthGuard)
//         .useValue({ canActivate: () => true })
//         .overrideGuard(RolesGuard)
//         .useValue({ canActivate: () => true })
//         .compile();

//         controller = module.get<ConsultaController>(ConsultaController);
//     });

//     it('consegue criar uma instancia de consulta controller', () => {
//         expect(controller).toBeDefined();
//     });
// });
