import { Injectable } from '@nestjs/common';
import { Account } from 'src/account/domain/account';
import { AccountDto } from '../dtos/account-dtos';

@Injectable()
export class AccountAssembler {
  toDto(account: Account) {
    return new AccountDto(
      account.id,
      account.userId,
      account.userName,
      account.email,
      account.onboarded,
      account.createdAt,
    );
  }

  toDtos(accounts: Account[]) {
    return accounts.map((account) => this.toDto(account));
  }
}
