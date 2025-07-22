import { HttpStatus, INestApplication } from '@nestjs/common';
import { AccountModule } from 'src/account/account.module';
import { AccountService } from 'src/account/application/account.service';
import * as request from 'supertest';
import { AccountRepository } from 'src/account/domain/account-repository';
import { AccountAssembler } from 'src/account/application/assemblers/account.assembler';
import { createAccountFixture } from '../domain/account.fixture';
import { createAccountDto } from '../application/account-dto.fixture';
import { setupE2ETest } from 'test/setup-e2e';

describe('AccountController (e2e)', () => {
  let app: INestApplication;
  let accountRepository: jest.Mocked<AccountRepository>;
  beforeAll(async () => {
    const { app: application, get } = await setupE2ETest({
      module: AccountModule,
      providers: [
        { provide: AccountService, useClass: AccountService },

        AccountAssembler,
      ],
      useMockers: true,
    });
    app = application;
    accountRepository = get(AccountRepository);
  });

  const account = createAccountFixture();

  describe('GET /accounts/me', () => {
    it('should return the current user account', async () => {
      accountRepository.findByUserId.mockResolvedValue(account);

      const response = await request(app.getHttpServer())
        .get('/accounts/me')
        .expect(HttpStatus.OK);

      const expected = {
        ...createAccountDto(account),
        createdAt: account.createdAt.toISOString(),
      };

      expect(response.body).toEqual(expected);
    });

    it('should return 404 if account not found', async () => {
      accountRepository.findByUserId.mockResolvedValue(null);

      const response = await request(app.getHttpServer())
        .get('/accounts/me')
        .expect(HttpStatus.NOT_FOUND);

      expect(response.body.message).toEqual('Account not found');
    });
  });

  describe('PUT /accounts/:id', () => {
    it('should update an account and return the updated data', async () => {
      const updatedAccount = {
        ...account,
        userName: 'new-username',
        onboarded: true,
      };

      accountRepository.findById.mockResolvedValue(account);
      accountRepository.save.mockResolvedValue(updatedAccount);

      const response = await request(app.getHttpServer())
        .put(`/accounts/${account.id}`)
        .send({ userName: 'new-username', onboarded: true })
        .expect(HttpStatus.OK);

      const expected = {
        ...createAccountDto(account),
        createdAt: updatedAccount.createdAt?.toISOString(),
      };

      expect(response.body).toEqual(expected);
    });
  });

  it('should return 400 if request body is invalid', async () => {
    const response = await request(app.getHttpServer())
      .put(`/accounts/${account.id}`)
      .send({ userName: '' })
      .expect(HttpStatus.BAD_REQUEST);

    expect(response.body.message).toContain('userName should not be empty');
  });

  it('should return 404 if account not found', async () => {
    accountRepository.findById.mockResolvedValue(null);

    const response = await request(app.getHttpServer())
      .put(`/accounts/non-existent-id`)
      .send({ userName: 'any', onboarded: true })
      .expect(HttpStatus.NOT_FOUND);

    expect(response.body.message).toEqual('Account not found');
  });

  afterAll(async () => {
    await app.close();
  });
});
