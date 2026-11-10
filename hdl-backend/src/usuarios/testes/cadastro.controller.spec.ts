import { Test } from "@nestjs/testing";
import { CadastroController } from "../cadastro.controller.js";
import { AuthService } from "../../auth/auth.service.js";


describe('CadastroController', () => {
    let controller: CadastroController;
    let authServiceMock: Partial<AuthService>;

    beforeEach(async () => {
        authServiceMock = {};

        const module = await Test.createTestingModule({

            controllers: [CadastroController],
            providers: [
                {
                    provide: AuthService,
                    useValue: authServiceMock 
                }
            ]

        }).compile();

        controller = module.get<CadastroController>(CadastroController);
    });

    it('consegue criar uma instancia de cadastro controller', async () => {
        expect(controller).toBeDefined();
    });
});