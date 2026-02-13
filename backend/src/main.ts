import { INestApplication, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import * as express from 'express';
import { https } from 'firebase-functions';
import { ClsMiddleware } from 'nestjs-cls';
import { AppModule } from './app.module';
import { BaseConfig } from './config/base.config';
import { GCPLogger, minLevel } from './logging';

let cachedNestApp: INestApplication;

const isProd = process.env.FUNCTION_NAME || process.env.FIREBASE_CONFIG;

async function createNestAppInstance(
  expressInstance?: express.Express,
): Promise<INestApplication> {
  const app = await NestFactory.create(
    AppModule,
    expressInstance ? new ExpressAdapter(expressInstance) : undefined,
    {
      bufferLogs: true,
      rawBody: true,
    },
  );

  app.use(
    new ClsMiddleware({ saveRes: false, resolveProxyProviders: false }).use,
  );

  if (isProd) {
    app.useLogger(app.get(GCPLogger));
    app.useLogger(minLevel('warn'));
  } else {
    app.useLogger(minLevel('verbose'));
  }
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.enableCors({
    origin: [
      'http://localhost:4000',
      'https://dnd-project-web.web.app',
      'https://dnd-project-web.firebaseapp.com',
    ],
    credentials: true,
  });
  await app.init();

  return app;
}

const firebaseExpressServer = express();

exports.api = https.onRequest(
  {
    region: 'northamerica-northeast1',
    secrets: [
      'GOOGLE_OAUTH_CLIENT_ID',
      'GOOGLE_OAUTH_CLIENT_SECRET',
      'JWT_SECRET',
    ],
  },
  async (req, res) => {
    if (!cachedNestApp) {
      cachedNestApp = await createNestAppInstance(firebaseExpressServer);
    }
    cachedNestApp.getHttpAdapter().getInstance()(req, res);
  },
);

if (!isProd) {
  (async () => {
    const localApp = await createNestAppInstance();
    const { port } = localApp.get<BaseConfig>(BaseConfig);
    await localApp.listen(port);
  })();
}
