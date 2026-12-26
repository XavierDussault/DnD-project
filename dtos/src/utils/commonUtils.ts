import { Character } from "~dtos/dto/character-dto";
import { ActionGrant } from "~dtos/types/action-grant";
import { DiceRoll } from "~dtos/types/dice-roll.type";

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

export const getChosenOptions = (
  character: Pick<Character, "choices">,
  choiceKey: string,
) =>
  new Set(
    [...character.choices.classSelection, ...character.choices.species]
      .filter((choice) => choice.id.includes(`${choiceKey}.`))
      .map((choice) => choice.value),
  );

interface HasActionGrants {
  name: string;
  actionGrants?: ActionGrant[];
}

export const getActionGrantsForChosenOptions = <T extends HasActionGrants>(
  availableOptions: T[],
  choiceKey: string,
  sharedResourceId?: string,
): ActionGrant[] =>
  availableOptions.flatMap((option) =>
    (option.actionGrants ?? []).map((baseGrant) => ({
      ...baseGrant,
      isGranted: (character: Character) =>
        getChosenOptions(character, choiceKey).has(option.name) &&
        resolve(baseGrant.isGranted, character),
      sharedResourceId: sharedResourceId ?? baseGrant.sharedResourceId,
    })),
  );

export function resolve<T>(
  value: T | ((character: Character) => T),
  character: Character,
): T {
  return typeof value === "function"
    ? (value as (c: Character) => T)(character)
    : value;
}

export function displayModifier(value: number, displayMinus = true): string {
  return value >= 0 ? "+" : displayMinus ? "-" : "";
}
