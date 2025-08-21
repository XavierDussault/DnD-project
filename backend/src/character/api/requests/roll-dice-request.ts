import { IsNumber } from 'class-validator';
import { UpdateDiceGroupRequest } from './update-dice-group-request';
import { RollDiceRequest as Request } from '~dtos/requests/character/roll-dice-request';

export class RollDiceRequest extends UpdateDiceGroupRequest implements Request {
  @IsNumber()
  rollIndex: number;
}
