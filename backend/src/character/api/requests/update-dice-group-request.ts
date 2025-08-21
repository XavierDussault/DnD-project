import { IsString } from 'class-validator';
import { UpdateDiceGroupRequest as Request } from '~dtos/requests/character/update-dice-group-request';

export class UpdateDiceGroupRequest implements Request {
  @IsString()
  diceGroupId: string;
}
