import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { AccountService } from '../application/account.service';
import { UpdateAccountRequest } from './requests/update-account-request';

@Controller('accounts')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Get('me')
  async me() {
    return await this.accountService.getCurrentUserAccount();
  }

  @Put(':id')
  async update(
    @Param('id') accountId: string,
    @Body() request: UpdateAccountRequest,
  ) {
    return this.accountService.updateAccount(accountId, request);
  }
}
