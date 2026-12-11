import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
  app.useGlobalFilters(new (await import('./common/filters/all-exceptions.filter.js')).AllExceptionsFilter());
}
bootstrap();
