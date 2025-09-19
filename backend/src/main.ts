import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClsMiddleware } from 'nestjs-cls';
import { BaseConfig } from './config/base.config';
import { GCPLogger, minLevel } from './logging';
import { https } from 'firebase-functions';
import express from 'express';
import { ExpressAdapter } from '@nestjs/platform-express';

async function createNestApp(expressInstance?: express.Express) {
  const app = await NestFactory.create(
    AppModule,
    expressInstance ? new ExpressAdapter(expressInstance) : undefined,
    {
      bufferLogs: true,
      rawBody: true,
    },
  );

  const { env, port, logLevel } = app.get<BaseConfig>(BaseConfig);

  app.use(
    new ClsMiddleware({ saveRes: false, resolveProxyProviders: false }).use,
  );

  if (env === 'production') {
    app.useLogger(app.get(GCPLogger));
    app.useLogger(minLevel('warn'));
  }

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.enableCors();

  return { app, env, port, logLevel };
}

if (process.env.FUNCTION_NAME) {
  const server = express();

  (async () => {
    const { app, logLevel } = await createNestApp(server);
    app.useLogger(minLevel(logLevel));
    await app.init();
  })();

  exports.api = https.onRequest({ region: 'northamerica-northeast1' }, server);
} else {
  (async () => {
    const { app, port, logLevel } = await createNestApp();
    await app.listen(port);
    app.useLogger(minLevel(logLevel));
  })();
}
