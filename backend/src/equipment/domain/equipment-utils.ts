import { Character } from 'src/character/domain/character';
import { ClassName } from '~dtos/enums/class-name';
import { DiceRoll } from '~dtos/types/dice-roll';

export const meetsClassAtunementCondition = (
  character: Character,
  classNames: ClassName[],
) =>
  character.classes.some((classLevel) => classNames.includes(classLevel.name));

export const meetsSpellCastingAtunementCondition = {
  en: 'requires attunement by a Spellcaster',
  fr: 'harmonisation requise avec un lanceur de sorts',
  condition: (character: Character) => character.spells.length > 0,
};

export const rechargeChargesBasedOnDiceRoll = (
  dice: DiceRoll,
  modifier = 0,
  diceAmount = 1,
): number => {
  let total = 0;

  for (let i = 0; i < diceAmount; i++) {
    total += Math.floor(Math.random() * dice) + 1;
  }

  return total + modifier;
};
