import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { start } from 'node:repl';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useStaticAssets("C:/reposclonados/programacion3RenatoPilamonta/proyecto1FrameworkNestjs/proyecto-ejm1-con-typescript-por-defoult/src/multimedia");

  await app.listen(process.env.PORT ?? 100);

  start('> ').context.app = app;
}

bootstrap();