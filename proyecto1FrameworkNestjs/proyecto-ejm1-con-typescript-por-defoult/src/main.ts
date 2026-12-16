import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { start } from 'node:repl';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 100);

  start('> ').context.app = app;
}

bootstrap();