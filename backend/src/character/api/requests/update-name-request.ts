import { IsString } from 'class-validator';
import { UpdateNameRequest as Request } from '~dtos/requests/character/update-name-request';

export class UpdateNameRequest implements Request {
  @IsString()
  name: string;
}
