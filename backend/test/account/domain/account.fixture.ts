import { Account } from 'src/account/domain/account';

export function createAccountFixture(
  email = 'email',
  userName = 'username',
  onboarded = false,
): Account {
  return {
    email,
    userName,
    onboarded,
    id: 'account-id',
    userId: 'user-id',
    createdAt: new Date(),
  };
}
