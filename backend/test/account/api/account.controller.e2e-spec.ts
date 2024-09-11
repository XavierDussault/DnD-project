import { HttpStatus, INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AccountModule } from 'src/account/account.module';
import { AccountService } from 'src/account/application/account.service';
import * as request from 'supertest';
import {
  overrideAuth,
  overrideDb,
  composeMockers,
  overrideLogger,
  overrideConfigs,
} from 'test/module-fixtures';
import { AccountRepository } from 'src/account/domain/account-repository';
import { AuthUser } from 'src/auth/domain/auth-user';
import { MockUserMiddleware } from 'test/mock-user-middleware';
import { UpdateAccountRequest } from 'src/account/api/requests/update-account-request';
import { APP_GUARD } from '@nestjs/core';
import { AccountAssembler } from 'src/account/application/assemblers/account-assemblers';

import { createAccount } from '../domain/account.fixture';
import { createAccountDto } from '../application/account-dto.fixture';

describe('AccountController (e2e)', () => {
  let app: INestApplication;

  const accountRepository = {
    findByUserId: jest.fn(),
    findSubscribedAccounts: jest.fn(),
    save: jest.fn(),
    findById: jest.fn(),
    findByCharacterId: jest.fn(),
  };
  const customerRepository = {
    findByOrgId: jest.fn(),
  };

  const billingService = { getTotalSubscriptionAmount: jest.fn() };

  beforeAll(async () => {
    const moduleSetup = Test.createTestingModule({
      imports: [AccountModule],
      providers: [
        {
          provide: AuthUser,
          useValue: { uid: 'user-id' },
        },
        { provide: AccountService, useClass: AccountService },
        {
          provide: AccountRepository,
          useValue: accountRepository,
        },

        AccountAssembler,
      ],
    })
      .overrideProvider(AccountRepository)
      .useValue(accountRepository);

    const dbMocker = overrideDb(moduleSetup);
    const authMocker = overrideAuth(moduleSetup);
    const loggerMocker = overrideLogger();
    const configsMocker = overrideConfigs(moduleSetup);
    moduleSetup.useMocker(
      composeMockers(dbMocker, authMocker, loggerMocker, configsMocker),
    );

    const module = await moduleSetup.compile();
    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    app.use(new MockUserMiddleware().use);

    await app.init();
  });

  const account = createAccount();

  describe('get/accounts/me', () => {
    it('should get currrent user account', async () => {
      accountRepository.findByUserId.mockResolvedValue(account);
      const response = await request(app.getHttpServer())
        .get('/accounts/me')
        .query({ memberId: 'member-id' })
        .expect(HttpStatus.OK);

      expect(
        createAccountDto({
          ...response.body,
          creationTime: new Date(response.body.creationTime),
        }),
      ).toEqual(createAccountDto(account));
    });
  });

  // TODO test update and request validation

  afterAll(async () => {
    await app.close();
  });
});
