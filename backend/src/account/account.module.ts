import { Module } from '@nestjs/common';
import { ClsModule } from 'nestjs-cls';
import { AuthUser } from 'src/auth/domain/auth-user';
import { DatabaseModule } from 'src/database.module';
import { AccountController } from './api/account.controller';
import { AccountService } from './application/account.service';
import { AccountAssembler } from './application/assemblers/account.assembler';

@Module({
  controllers: [AccountController],
  imports: [DatabaseModule.forRoot(), ClsModule.forFeature(AuthUser)],
  providers: [AccountAssembler, AccountService],
  exports: [AccountService],
})
export class AccountModule {}
