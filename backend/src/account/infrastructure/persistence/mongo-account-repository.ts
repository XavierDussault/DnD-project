import { Injectable } from '@nestjs/common';
import { Account } from 'src/account/domain/account';
import { AccountRepository } from 'src/account/domain/account-repository';
import { AccountNotFoundException } from 'src/account/domain/exceptions/account-not-found-exception';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class MongoAccountRepository implements AccountRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(account: Account) {
    try {
      return await this.prisma.account.upsert({
        where: { id: account.id },
        update: { userName: account.userName, onboarded: account.onboarded },
        create: {
          id: account.id,
          userId: account.userId,
          userName: account.userName,
          email: account.email,
          onboarded: account.onboarded,
          createdAt: account.createdAt,
        },
      });
    } catch (cause) {
      throw Error('Failed to save account in database', {
        cause,
      });
    }
  }

  async findByUserId(userId: string) {
    const account = await this.prisma.account.findUnique({
      where: { userId },
    });

    if (!account) {
      throw new AccountNotFoundException();
    }

    return account;
  }

  async findById(id: string): Promise<Account> {
    const account = await this.prisma.account.findUnique({
      where: { id },
    });

    if (!account) {
      throw new AccountNotFoundException();
    }

    return account;
  }

  async existsForUser(email: string) {
    const count = await this.prisma.account.count({ where: { email } });

    return count > 0;
  }
}
