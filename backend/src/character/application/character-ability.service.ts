import { Injectable } from '@nestjs/common';
import { Character } from '../domain/character';
import { randomUUID } from 'crypto';

@Injectable()
export class CharacterAbilityService {
  EMPTY_DICE_ROLLS = [...Array(6)].map(() => ({
    dice: [],
  }));

  addDiceGroup(character: Character): void {
    character.diceGroups.push({
      rolls: this.EMPTY_DICE_ROLLS,
      id: randomUUID(),
    });
  }
  removeDiceGroup(character: Character, diceGroupId: string): void {
    character.diceGroups = character.diceGroups.filter(
      (group) => diceGroupId !== group.id,
    );
    this.clearDiceGroupChoices(character, diceGroupId);
  }

  resetDiceGroup(character: Character, diceGroupId: string): void {
    character.diceGroups = character.diceGroups.map((group) =>
      group.id === diceGroupId
        ? {
            id: diceGroupId,
            rolls: this.EMPTY_DICE_ROLLS,
          }
        : group,
    );
    this.clearDiceGroupChoices(character, diceGroupId);
  }

  rollDiceGroup(
    character: Character,
    diceGroupId: string,
    rollIndex: number,
  ): void {
    const rolledDice = [...Array(4)].map(() => this.rollD6Die());

    character.diceGroups = character.diceGroups.map((group) =>
      group.id === diceGroupId
        ? {
            id: diceGroupId,
            rolls: group.rolls.map((roll, i) =>
              i === rollIndex ? { dice: rolledDice } : roll,
            ),
          }
        : group,
    );
  }

  private rollD6Die(): number {
    return Math.floor(Math.random() * 6) + 1;
  }

  private clearDiceGroupChoices(character: Character, diceGroupId: string) {
    character.choices.abilityScores = character.choices.abilityScores.filter(
      (choice) => !choice.id.includes(diceGroupId),
    );
  }
}
