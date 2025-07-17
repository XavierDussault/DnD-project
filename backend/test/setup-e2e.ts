// test/utils/setup-e2e.ts

import {
  INestApplication,
  ValidationPipe,
  Provider,
  Type,
} from '@nestjs/common';
import { Test, TestingModuleBuilder } from '@nestjs/testing';
import { APP_FILTER } from '@nestjs/core';
import { AppExceptionFilter } from 'src/errors/api/app.exception-filter';
import {
  composeMockers,
  overrideAuth,
  overrideDb,
  overrideLogger,
  overrideConfigs,
  overrideRepoModules,
} from './module-fixtures';
import { AuthUser } from 'src/auth/domain/auth-user';
import { MockUserMiddleware } from './mock-user-middleware';
import { RequestLogger } from 'src/logging';

interface SetupE2EOptions {
  module: Type;
  providers?: Provider[];
  useMockers?: boolean;
  overrides?: (builder: TestingModuleBuilder) => void;
}

export async function setupE2ETest({
  module,
  providers = [],
  useMockers = true,
  overrides,
}: SetupE2EOptions) {
  const builder = Test.createTestingModule({
    imports: [module],
    providers: [
      {
        provide: APP_FILTER,
        useClass: AppExceptionFilter,
      },
      {
        provide: RequestLogger,
        useValue: {
          error: jest.fn(),
          log: jest.fn(),
          warn: jest.fn(),
        },
      },
      {
        provide: AuthUser,
        useValue: { uid: 'user-id' },
      },
      ...providers,
    ],
  });

  if (useMockers) {
    const dbMocker = overrideDb(builder);
    const authMocker = overrideAuth(builder);
    const configMocker = overrideConfigs(builder);
    overrideRepoModules(builder);

    builder.useMocker(composeMockers(dbMocker, authMocker, configMocker));
  }

  if (overrides) {
    overrides(builder);
  }

  const moduleRef = await builder.compile();
  const app = moduleRef.createNestApplication();

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.use(new MockUserMiddleware().use);

  await app.init();

  return { app, get: moduleRef.get.bind(moduleRef) };
}
