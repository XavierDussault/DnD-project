import { AccountService } from 'src/account/application/account.service';
import { AuthUser } from 'src/auth/domain/auth-user';
import { AccountAssembler } from 'src/account/application/assemblers/account-assemblers';
import { AccountRepository } from 'src/account/domain/account-repository';
import { Test } from '@nestjs/testing';
import { composeMockers, overrideDb } from 'test/module-fixtures';
import { createAccount } from '../domain/account.fixture';
import { createAccountDto } from './account-dto.fixture';

describe('AccountService', () => {
  const CURRENT_USER = { uid: 'user-id', email: 'user-email' };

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
    it('should return the account DTO ', async () => {
      const account = createAccount();
      accountRepository.findByUserId.mockResolvedValue(account);

      const result = await accountService.getCurrentUserAccount();

      expect(result).toEqual(createAccountDto(account));
    });
  });

  //TODO test update function
});
