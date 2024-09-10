import { Module } from '@nestjs/common';
import { ClsModule } from 'nestjs-cls';
import { AuthUser } from 'src/auth/domain/auth-user';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AccountController } from './api/account.controller';
import { AccountService } from './application/account.service';
import { AccountAssembler } from './application/assemblers/account-assemblers';
import { FindAccountModule } from './find-account.module';

@Module({
  controllers: [AccountController],
  imports: [PrismaModule, ClsModule.forFeature(AuthUser), FindAccountModule],
  providers: [AccountAssembler, AccountService],
  exports: [AccountService],
})
export class AccountModule {}
