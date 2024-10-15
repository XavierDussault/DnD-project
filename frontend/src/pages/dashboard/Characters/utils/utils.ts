import { CLASSES } from "~dtos/constants/classes/character-class";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";

export const getTextFromValue = (
  arr: {
    text: string;
    value: string;
  }[],
  value: string | undefined,
) => arr.find((item) => item.value === value)?.text;

export function findMatchingClass(classLevel: ClassLevel) {
  return CLASSES.find(
    (characterClass) => characterClass.type === classLevel.name,
  );
}

export function getAverageHitDieValue(hitDie: number) {
  return hitDie / 2 + 0.5;
}

export function getFixedHp(character?: Character) {
  if (!character?.classes) {
    return 0;
  }
  const baseClass = character.classes[0];
  const matchingBaseClass = baseClass
    ? findMatchingClass(baseClass)
    : undefined;
  const baseHitDie = matchingBaseClass ? matchingBaseClass.hitDie : 0;
  const firstLevelHp = matchingBaseClass ? matchingBaseClass.hitDie + 0 : 0;
  const firstClassBonusHp = baseClass
    ? (baseClass.level - 1) * (Math.ceil(getAverageHitDieValue(baseHitDie)) + 0)
    : 0;

  const multiclasses = character.classes.slice(1);

  const multiclassBonusHps = multiclasses.map((classLevel) => {
    const matchingClass = findMatchingClass(classLevel);
    const hitDie = matchingClass ? matchingClass.hitDie : 0;
    return (
      (baseClass ? baseClass.level : 0) *
      (Math.ceil(getAverageHitDieValue(hitDie)) + 0)
    );
  });

  let multiClassBonusHp = 0;
  multiclassBonusHps.forEach((bonusHp) => {
    multiClassBonusHp += bonusHp;
  });

  return firstLevelHp + firstClassBonusHp + multiClassBonusHp;
}

export function getMaxHitPoints(character?: Character): number {
  if (character?.healthPoints.overrideHp) {
    return character?.healthPoints.overrideHp;
  }
  const hpModifierValue = character?.healthPoints.hpModifier ?? 0;

  const maxValue =
    (character?.preferences.hitPointType === HitPointsManagement.MANUAL
      ? character.healthPoints.rolledHp
      : getFixedHp(character)) + hpModifierValue;

  return maxValue > 0 ? maxValue : 1;
}

export function getTotalAverageHp(character?: Character) {
  if (!character) {
    return 0;
  }
  const baseClass = character.classes[0];
  const matchingBaseClass = baseClass
    ? findMatchingClass(baseClass)
    : undefined;
  const baseHitDie = matchingBaseClass ? matchingBaseClass.hitDie : 0;
  const firstLevelHp = matchingBaseClass ? matchingBaseClass.hitDie + 0 : 0;
  const firstClassBonusHp = baseClass
    ? Math.floor((baseClass.level - 1) * getAverageHitDieValue(baseHitDie)) + 0
    : 0;

  const multiclasses = character.classes.slice(1);

  const multiclassBonusHps = multiclasses.map((classLevel) => {
    const matchingClass = findMatchingClass(classLevel);
    const hitDie = matchingClass ? matchingClass.hitDie : 0;
    return (
      Math.floor(
        (baseClass ? baseClass.level : 0) * getAverageHitDieValue(hitDie),
      ) + 0
    );
  });

  let multiClassBonusHp = 0;
  multiclassBonusHps.forEach((bonusHp) => {
    multiClassBonusHp += bonusHp;
  });

  return firstLevelHp + firstClassBonusHp + multiClassBonusHp;
}

export function getTotalPossibleHp(hitDice: string[]) {
  let totalPossibleHp = 0;

  hitDice.forEach((hitDie) => {
    const diceValues = hitDie.split("d");
    totalPossibleHp +=
      parseInt(diceValues[0] ?? "0", 10) * parseInt(diceValues[1] ?? "0", 10);
  });
  return totalPossibleHp;
}
