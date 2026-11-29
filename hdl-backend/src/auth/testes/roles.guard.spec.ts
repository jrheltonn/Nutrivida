import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from '../roles.guard.js';

describe('RolesGuard', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  beforeEach(() => {
    reflector = new Reflector();
    guard = new RolesGuard(reflector);
  });

  /*it('deve permitir acesso se a rota não exigir roles', () => {
    vi.spyOn(reflector, 'getAllAndOverride').mockReturnValue(undefined);
    const context = { getHandler: vi.fn(), getClass: vi.fn() } as unknown as ExecutionContext;
    
    expect(guard.canActivate(context)).toBe(true);
  });*/

  /*it('deve bloquear o acesso (retornar false) se o usuário não tiver a role exigida', () => {
    vi.spyOn(reflector, 'getAllAndOverride').mockReturnValue(['nutricionista']);
    
    const context = {
      getHandler: vi.fn(),
      getClass: vi.fn(),
      switchToHttp: () => ({
        getRequest: () => ({ 
          user: { roles: ['paciente'] } // Simulando payload do JWT de um Paciente
        }), 
      }),
    } as unknown as ExecutionContext;

    expect(guard.canActivate(context)).toBe(false);
  });*/

  it('deve permitir o acesso (retornar true) se o usuário tiver a role exigida', () => {
    vi.spyOn(reflector, 'getAllAndOverride').mockReturnValue(['nutricionista']);
    
    const context = {
      getHandler: vi.fn(),
      getClass: vi.fn(),
      switchToHttp: () => ({
        getRequest: () => ({ 
          user: { roles: ['nutricionista'] } // Simulando payload de um Nutricionista
        }), 
      }),
    } as unknown as ExecutionContext;

    expect(guard.canActivate(context)).toBe(true);
  });
});