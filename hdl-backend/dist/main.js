import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import path from 'path';
import { fileURLToPath } from 'url';
async function bootstrap() {
    const app = await NestFactory.create(AppModule, {
        instrument: ObserveInstrument,
    });
    await app.listen(process.env.PORT ?? 3000);
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    app.setBaseViewsDir(path.join(__dirname, '..', 'views'));
    app.setViewEngine('hbs');
}
await bootstrap();
//# sourceMappingURL=main.js.map