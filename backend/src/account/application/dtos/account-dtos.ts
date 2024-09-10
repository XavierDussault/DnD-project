import { Account as Dto } from '~dtos/dto/account-dto';

export class AccountDto implements Dto {
  constructor(
    public id: string,
    public userId: string,
    public userName: string,
    public email: string,
    public onboarded: boolean,
    public createdAt: Date,
  ) {}
}
