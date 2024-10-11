import { IsNumber } from 'class-validator';
import { UpdateXpRequest as Request } from '~dtos/requests/character/update-xp-request';

export class UpdateXpRequest implements Request {
  @IsNumber() xp: number;
}
