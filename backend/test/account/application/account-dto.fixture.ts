import { AccountDto } from 'src/account/application/dtos/account-dtos';
import { Account } from 'src/account/domain/account';

export function createAccountDto(account: Account) {
  return new AccountDto(
    account.id,
    account.userId,
    account.userName,
    account.email,
    account.onboarded,
    account.createdAt,
  );
}
