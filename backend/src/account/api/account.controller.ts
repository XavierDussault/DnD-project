import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { AccountService } from '../application/account.service';
import { UpdateAccountRequest } from './requests/update-account-request';
import { User } from 'src/auth/api/decorators/auth-user.decorator';
import { AuthUser } from 'src/auth/domain/auth-user';

@Controller('accounts')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Get('me')
  async me(@User() authUser: AuthUser) {
    return this.accountService.getCurrentUserAccount(authUser);
  }

  @Put(':id')
  async update(
    @Param('id') accountId: string,
    @Body() request: UpdateAccountRequest,
  ) {
    return this.accountService.updateAccount(accountId, request);
  }
}
