import { Inject, Injectable } from '@nestjs/common';
import { AccountRepository } from 'src/account/domain/account-repository';
import { AuthUser } from 'src/auth/domain/auth-user';
import { AccountAssembler } from './assemblers/account.assembler';
import { UpdateAccountRequest } from '../api/requests/update-account-request';
import { AccountNotFoundException } from '../domain/exceptions/account-not-found-exception';

@Injectable()
export class AccountService {
  constructor(
    private readonly accountAssembler: AccountAssembler,
    @Inject(AccountRepository)
    private readonly accountRepository: AccountRepository,
    @Inject(AuthUser) readonly user: AuthUser,
  ) {}

  async getCurrentUserAccount() {
    const account = await this.accountRepository.findByUserId(this.user.uid);

    if (!account) {
      throw new AccountNotFoundException();
    }

    return this.accountAssembler.toDto(account);
  }

  async updateAccount(accountId: string, updateRequest: UpdateAccountRequest) {
    const account = await this.accountRepository.findById(accountId);

    if (!account) {
      throw new AccountNotFoundException();
    }

    account.userName = updateRequest.userName;
    account.onboarded = updateRequest.onboarded;

    const updatedAccount = await this.accountRepository.save(account);
    return this.accountAssembler.toDto(updatedAccount);
  }
}
