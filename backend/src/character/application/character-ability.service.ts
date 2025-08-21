import { Injectable } from '@nestjs/common';
import { Character } from '../domain/character';
import { randomUUID } from 'crypto';
import { calculateTopThreeSum } from '~dtos/utils/abilityUtils';
import { Ability } from '~dtos/enums/ability';
import { UpdateAbilityScoresRequest } from '~dtos/requests/character/update-ability-scores-request';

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

  applyRolledAbilities(character: Character, diceGroupId: string) {
    const groupChoices = (character.choices.abilityScores ?? []).filter(
      (choice) => choice.id.endsWith(diceGroupId),
    );

    const group = character.diceGroups.find((g) => g.id === diceGroupId);
    if (group) {
      for (const choice of groupChoices) {
        const [_, rollIndexStr] = choice.id.split('.');
        const rollIndex = parseInt(rollIndexStr, 10);
        const ability = choice.value;

        const roll = group.rolls[rollIndex];

        character.abilityScores[ability].baseScore = roll
          ? calculateTopThreeSum(roll.dice)
          : character.abilityScores[ability].baseScore;
      }
    }
  }

  applyAbilityScore(
    character: Character,
    request: UpdateAbilityScoresRequest,
  ): void | Promise<void> {
    const ability = character.abilityScores[request.ability];
    character.abilityScores[request.ability] = {
      ...ability,
      baseScore: request.baseScore ?? null,
      overrideScore: request.overrideScore ?? null,
      scoreModifier: request.scoreModifier ?? null,
    };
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
