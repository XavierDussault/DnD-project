import { Injectable } from '@nestjs/common';
import { Account } from 'src/account/domain/account';
import { AccountRepository } from 'src/account/domain/account-repository';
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
    return await this.prisma.account.findUnique({
      where: { userId },
    });
  }

  async findById(id: string): Promise<Account> {
    return await this.prisma.account.findUnique({
      where: { id },
    });
  }

  async existsForUser(email: string) {
    const count = await this.prisma.account.count({ where: { email } });

    return count > 0;
  }
}
