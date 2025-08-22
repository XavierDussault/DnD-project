import { Inject, Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { CharacterAbilityService } from '../character-ability.service';
import { UpdateDiceGroupStrategy } from './update-dice-group.strategy';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';

@Injectable()
export class AddDiceGroupStrategy
  implements UpdateDiceGroupStrategy<DiceGroupAction.ADD>
{
  action: DiceGroupAction.ADD = DiceGroupAction.ADD;

  constructor(
    @Inject(CharacterAbilityService)
    private readonly abilityService: CharacterAbilityService,
  ) {}
  execute(character: Character): void {
    this.abilityService.addDiceGroup(character);
  }
}
