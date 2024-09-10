import { Module } from '@nestjs/common';
import { ClsModule } from 'nestjs-cls';
import { AuthUser } from 'src/auth/domain/auth-user';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AccountRepository } from './domain/account-repository';
import { MongoAccountRepository } from './infrastructure/persistence/mongo-account-repository';

@Module({
  imports: [PrismaModule, ClsModule.forFeature(AuthUser)],
  providers: [
    {
      provide: AccountRepository,
      useClass: MongoAccountRepository,
    },
  ],
  exports: [AccountRepository],
})
export class FindAccountModule {}
