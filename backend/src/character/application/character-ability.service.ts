import { Injectable } from '@nestjs/common';
import { Character } from '../domain/character';

@Injectable()
export class CharacterAbilityService {
  addDiceGroup(character: Character): void | Promise<void> {
    character.diceGroups.push({
      rolls: [...Array(6)].map(() => ({
        dice: [],
      })),
    });
  }
  removeDiceGroup(
    character: Character,
    diceGroupIndex: number,
  ): void | Promise<void> {
    character.diceGroups = character.diceGroups.filter(
      (_, i) => diceGroupIndex !== i,
    );
  }
}
