import { Test } from "@nestjs/testing";
import { JwtService } from "@nestjs/jwt";
import { AuthController } from "../auth.controller.js";
import { AuthService } from "../auth.service.js";

describe('AuthController', () => {
    let controller: AuthController;
    let authServiceMock: Partial<AuthService>;

    beforeEach(async () => {
        authServiceMock = {};

        const module = await Test.createTestingModule({

            controllers: [AuthController],
            providers: [
                {
                    provide: AuthService,
                    useValue: authServiceMock 
                },
                {
                    provide: JwtService,
                    useValue: {}
                }
            ]

        }).compile();

        controller = module.get<AuthController>(AuthController);
    });

    it('consegue criar uma instancia de auth controller', async () => {
        expect(controller).toBeDefined();
    });
});