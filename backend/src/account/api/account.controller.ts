import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Put,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { AccountService } from '../application/account.service';
import { UpdateAccountRequest } from './requests/update-account-request';

@Controller('accounts')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Get('me')
  async me(@Res() res: Response) {
    const account = await this.accountService.getCurrentUserAccount();
    return res.status(HttpStatus.OK).json(account);
  }

  @Put(':id')
  async update(
    @Param('id') accountId: string,
    @Body() request: UpdateAccountRequest,
    @Res() res: Response,
  ) {
    const account = await this.accountService.updateAccount(accountId, request);
    return res.status(HttpStatus.OK).json(account);
  }
}
