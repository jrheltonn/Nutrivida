import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import path from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import { fileURLToPath } from 'url';


async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
  });

  app.enableCors({
    // origin: ['http://localhost:8081'],
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.useGlobalPipes(new ValidationPipe()); // Adiciona o ValidationPipe globalmente
  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
  

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  app.setBaseViewsDir(path.join(__dirname, '../../views'));
  app.setViewEngine('hbs');
}
await bootstrap();
 