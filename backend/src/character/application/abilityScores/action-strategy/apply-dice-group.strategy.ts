import { Inject, Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { CharacterAbilityService } from '../character-ability.service';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { UpdateDiceGroupRequest } from 'src/character/api/requests/update-dice-group-request';
import { UpdateDiceGroupStrategy } from './update-dice-group.strategy';

@Injectable()
export class ApplyDiceGroupStrategy
  implements UpdateDiceGroupStrategy<DiceGroupAction.APPLY>
{
  action: DiceGroupAction.APPLY = DiceGroupAction.APPLY;

  constructor(
    @Inject(CharacterAbilityService)
    private readonly abilityService: CharacterAbilityService,
  ) {}
  execute(character: Character, { diceGroupId }: UpdateDiceGroupRequest): void {
    this.abilityService.applyRolledAbilities(character, diceGroupId);
  }
}
