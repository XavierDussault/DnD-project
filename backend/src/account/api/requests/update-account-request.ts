import { IsArray, IsBoolean, IsNotEmpty, IsOptional } from 'class-validator';
import { UpdateAccountRequest as Request } from '~dtos/requests/update-account-request';

export class UpdateAccountRequest implements Request {
  @IsNotEmpty()
  readonly userName: string;

  @IsOptional()
  @IsBoolean()
  readonly onboarded: boolean;
}
