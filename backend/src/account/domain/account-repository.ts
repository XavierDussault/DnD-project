import { Account } from './account';

export const AccountRepository = Symbol('AccountRepository');

export interface AccountRepository {
  save(account: Account): Promise<Account>;
  findByUserId(userId: string): Promise<Account>;
  findById(id: string): Promise<Account>;
  existsForUser(email: string): Promise<boolean>;
}
