import { Inject, Injectable } from '@nestjs/common';
import { UpdateDiceGroupStrategy } from './update-dice-group.strategy';
import { RollDiceRequest } from 'src/character/api/requests/roll-dice-request';
import { CharacterAbilityService } from '../character-ability.service';
import { Character } from 'src/character/domain/character';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';

@Injectable()
export class RollDiceGroupStrategy
  implements UpdateDiceGroupStrategy<DiceGroupAction.ROLL>
{
  action: DiceGroupAction.ROLL = DiceGroupAction.ROLL;

  constructor(
    @Inject(CharacterAbilityService)
    private readonly abilityService: CharacterAbilityService,
  ) {}

  execute(character: Character, { diceGroupId, rollIndex }: RollDiceRequest) {
    this.abilityService.rollDiceGroup(character, diceGroupId, rollIndex);
  }
}
