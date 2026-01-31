import { AccountService } from 'src/account/application/account.service';
import { AuthUser } from 'src/auth/domain/auth-user';
import { AccountAssembler } from 'src/account/application/assemblers/account.assembler';
import { AccountRepository } from 'src/account/domain/account-repository';
import { Test } from '@nestjs/testing';
import { composeMockers, overrideDb } from 'test/module-fixtures';
import { createAccountFixture } from '../domain/account.fixture';
import { createAccountDto } from './account-dto.fixture';
import { AccountNotFoundException } from 'src/account/domain/exceptions/account-not-found-exception';

describe('AccountService', () => {
  const CURRENT_USER: AuthUser = {
    uid: 'user-id', email: 'user-email',
    idToken: 'tokenId',
    name: 'test_user',
    providerId: 'google.com',
  };

  let accountService: AccountService;
  let accountRepository: jest.Mocked<AccountRepository>;

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      providers: [
        AccountService,
        {
          provide: AuthUser,
          useValue: CURRENT_USER,
        },
        AccountAssembler,
      ],
    });

    moduleSetup.useMocker(composeMockers(overrideDb(moduleSetup)));

    const module = await moduleSetup.compile();

    accountService = module.get<AccountService>(AccountService);
    accountRepository = module.get(AccountRepository);
  });

  describe('getCurrentUserAccount', () => {
    it('should return the account DTO', async () => {
      const account = createAccountFixture();
      accountRepository.findByUserId.mockResolvedValue(account);

      const result = await accountService.getCurrentUserAccount(CURRENT_USER);

      expect(result).toEqual(createAccountDto(account));
    });

    it('should throw AccountNotFoundException if no account matches user ID', async () => {
      accountRepository.findByUserId.mockResolvedValue(null);

      await expect(accountService.getCurrentUserAccount(CURRENT_USER)).rejects.toThrow(
        AccountNotFoundException,
      );
    });
  });

  describe('updateAccount', () => {
    const updateRequest = { userName: 'newName', onboarded: true };

    it('should update an existing account and return the updated DTO', async () => {
      const existingAccount = createAccountFixture();
      const updatedAccount = { ...existingAccount, ...updateRequest };
      const expectedDto = createAccountDto(updatedAccount);

      accountRepository.findById.mockResolvedValue(existingAccount);
      accountRepository.save.mockResolvedValue(updatedAccount);

      const result = await accountService.updateAccount(
        existingAccount.id,
        updateRequest,
      );

      expect(result).toEqual(expectedDto);
    });

    it('should return AccountNotFoundException if no account match UserId', async () => {
      accountRepository.findByUserId.mockResolvedValue(null);

      await expect(
        accountService.updateAccount('random-id', updateRequest),
      ).rejects.toThrow(AccountNotFoundException);
    });
  });
});
