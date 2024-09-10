import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ClsMiddleware } from 'nestjs-cls';
import { AppModule } from './app.module';
import { BaseConfig } from './config/base.config';
import { GCPLogger, minLevel } from './logging';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
    rawBody: true,
  });
  const { env, port, logLevel } = app.get<BaseConfig>(BaseConfig);

  app.use(
    new ClsMiddleware({ saveRes: false, resolveProxyProviders: false }).use,
  );

  if (env === 'production') {
    app.useLogger(app.get(GCPLogger));
    app.useLogger(minLevel('warn'));
  }

  const validationPipe = new ValidationPipe({ whitelist: true });
  app.useGlobalPipes(validationPipe);

  app.enableCors();

  await app.listen(port);
  app.useLogger(minLevel(logLevel));
}

bootstrap();
