import { ValidationPipe, INestApplication } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClsMiddleware } from 'nestjs-cls';
import { BaseConfig } from './config/base.config';
import { GCPLogger, minLevel } from './logging';
import { https } from 'firebase-functions';
import * as express from 'express';
import { ExpressAdapter } from '@nestjs/platform-express';

let cachedNestApp: INestApplication;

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

  const { env, logLevel } = app.get<BaseConfig>(BaseConfig);

  app.use(
    new ClsMiddleware({ saveRes: false, resolveProxyProviders: false }).use,
  );

  app.use((req, res, next) => {
    if (req.method === 'OPTIONS') {
      res.header('Access-Control-Allow-Origin', req.headers.origin);
      res.header(
        'Access-Control-Allow-Methods',
        'GET,POST,PUT,DELETE,PATCH,OPTIONS',
      );
      res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      res.sendStatus(204);
    } else {
      next();
    }
  });

  if (env === 'production') {
    app.useLogger(app.get(GCPLogger));
    app.useLogger(minLevel('warn'));
  } else {
    app.useLogger(minLevel(logLevel));
  }

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.enableCors({
    origin: (origin, callback) => {
      const allowed = [
        'http://localhost:5173',
        'https://dnd-project-web.web.app',
        'https://dnd-project-web.firebaseapp.com',
      ];
      if (!origin || allowed.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  });
  await app.init();

  return app;
}

const firebaseExpressServer = express();

exports.api = https.onRequest(
  { region: 'northamerica-northeast1' },
  async (req, res) => {
    if (!cachedNestApp) {
      cachedNestApp = await createNestAppInstance(firebaseExpressServer);
    }
    cachedNestApp.getHttpAdapter().getInstance()(req, res);
  },
);

if (!process.env.FUNCTION_NAME && !process.env.FIREBASE_CONFIG) {
  (async () => {
    const localApp = await createNestAppInstance();
    const { port } = localApp.get<BaseConfig>(BaseConfig);
    await localApp.listen(port);
  })();
}
