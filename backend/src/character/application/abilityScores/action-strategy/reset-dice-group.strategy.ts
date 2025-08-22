import { Inject, Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { CharacterAbilityService } from '../character-ability.service';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { UpdateDiceGroupStrategy } from './update-dice-group.strategy';
import { UpdateDiceGroupRequest } from 'src/character/api/requests/update-dice-group-request';

@Injectable()
export class ResetDiceGroupStrategy
  implements UpdateDiceGroupStrategy<DiceGroupAction.RESET>
{
  action: DiceGroupAction.RESET = DiceGroupAction.RESET;

  constructor(
    @Inject(CharacterAbilityService)
    private readonly abilityService: CharacterAbilityService,
  ) {}
  execute(character: Character, { diceGroupId }: UpdateDiceGroupRequest): void {
    this.abilityService.resetDiceGroup(character, diceGroupId);
  }
}
