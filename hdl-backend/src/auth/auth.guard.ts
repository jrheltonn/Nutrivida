
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException, Request } from '@nestjs/common';
import { jwtConstants } from './constants.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {} 

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        const token = this.extractTokenFromHeader(request);

        if (!token) {
            throw new UnauthorizedException('Token de autenticação não encontrado');
        }

        try {
            const payload = await this.jwtService.verifyAsync(token, {
                 secret: jwtConstants.secret,
            });

            request['user'] = payload; 
        }catch (error) {
            console.error('Erro na validação do JWT:', error);
            throw new UnauthorizedException();
        }

        return true;
    }

    private extractTokenFromHeader(request: Request | any): string | undefined {
        const [type, token] = request.headers['authorization']?.split(' ') ?? [];    
        return type == 'Bearer' ? token : undefined;
    }
}
