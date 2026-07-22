import { Character } from "~dtos/dto/character-dto";

export const getTextFromValue = (
  arr: {
    text: string;
    value: string;
  }[],
  value: string | undefined,
) => arr.find((item) => item.value === value)?.text;

export function getAverageHitDieValue(hitDie: number) {
  return hitDie / 2 + 0.5;
}

export function getLevelSum(character?: Character) {
  if (!character) {
    return 0;
  }

  return character.classes.reduce(
    (total, classLevel) => total + classLevel.level,
    0,
  );
}
