import { RollDiceRequest } from 'src/character/api/requests/roll-dice-request';
import { UpdateDiceGroupRequest } from 'src/character/api/requests/update-dice-group-request';
import { Character } from 'src/character/domain/character';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';

type DiceGroupActionPayloads = {
  [DiceGroupAction.ADD]: undefined;
  [DiceGroupAction.REMOVE]: UpdateDiceGroupRequest;
  [DiceGroupAction.RESET]: UpdateDiceGroupRequest;
  [DiceGroupAction.ROLL]: RollDiceRequest;
  [DiceGroupAction.APPLY]: UpdateDiceGroupRequest;
};

export interface UpdateDiceGroupStrategy<A extends DiceGroupAction> {
  action: A;
  execute(character: Character, body: DiceGroupActionPayloads[A]): void;
}
