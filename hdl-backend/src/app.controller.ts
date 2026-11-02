import { Controller, Get, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import { IsPublic } from './auth/decorators/public.decorator.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @IsPublic()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  
  @IsPublic()
  @Get('cadastro/usuario')
  @Render('teste_cadastro_user')
  getPageTeste() {
    return false;
  }
}
