import { IsOptional, IsString } from 'class-validator';
import { UpdatePossessionsRequest as Request } from '~dtos/requests/equipment/update-possessions-request';

export class UpdatePossessionsRequest implements Request {
  @IsOptional()
  @IsString()
  possessions?: string;
}
