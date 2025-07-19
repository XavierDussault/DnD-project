import { findReferenceClass } from "~dtos/utils/classNameUtils";
import { getAbilityScoreModifier } from "~dtos/constants/utils/classes-utils";
import { AbilityScores, Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";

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

export function getFixedHp(character?: Character) {
  if (!character?.classes) {
    return 0;
  }
  const constitutionModifier = getAbilityScoreModifier(
    Ability.CONSTITUTION,
    character.abilityScores,
  );
  const baseClass = character.classes[0];
  const matchingBaseClass = baseClass
    ? findReferenceClass(baseClass.name, baseClass.edition)
    : undefined;
  const baseHitDie = matchingBaseClass ? matchingBaseClass.hitDie : 0;
  const firstLevelHp = matchingBaseClass
    ? matchingBaseClass.hitDie + constitutionModifier
    : 0;
  const firstClassBonusHp = baseClass
    ? (baseClass.level - 1) *
      (Math.ceil(getAverageHitDieValue(baseHitDie)) + constitutionModifier)
    : 0;

  const multiclasses = character.classes.slice(1);

  const multiclassBonusHps = multiclasses.map((classLevel) => {
    const matchingClass = findReferenceClass(
      classLevel.name,
      classLevel.edition,
    );
    const hitDie = matchingClass ? matchingClass.hitDie : 0;
    return (
      (baseClass ? classLevel.level : 0) *
      (Math.ceil(getAverageHitDieValue(hitDie)) + constitutionModifier)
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
  const constitutionModifier = getAbilityScoreModifier(
    Ability.CONSTITUTION,
    character.abilityScores,
  );
  const baseClass = character.classes[0];
  const matchingBaseClass = baseClass
    ? findReferenceClass(baseClass.name, baseClass.edition)
    : undefined;
  const baseHitDie = matchingBaseClass ? matchingBaseClass.hitDie : 0;
  const firstLevelHp = matchingBaseClass
    ? matchingBaseClass.hitDie + constitutionModifier
    : 0;
  const firstClassBonusHp = baseClass
    ? Math.floor(
        (baseClass.level - 1) *
          (getAverageHitDieValue(baseHitDie) + constitutionModifier),
      )
    : 0;

  const multiclasses = character.classes.slice(1);

  const multiclassBonusHps = multiclasses.map((classLevel) => {
    const matchingClass = findReferenceClass(
      classLevel.name,
      classLevel.edition,
    );
    const hitDie = matchingClass ? matchingClass.hitDie : 0;
    return (
      Math.floor(
        (matchingClass ? classLevel.level : 0) * getAverageHitDieValue(hitDie),
      ) + constitutionModifier
    );
  });

  let multiClassBonusHp = 0;
  multiclassBonusHps.forEach((bonusHp) => {
    multiClassBonusHp += bonusHp;
  });

  return firstLevelHp + firstClassBonusHp + multiClassBonusHp;
}

export function getTotalPossibleHp(
  hitDice: string[],
  abilityScores: AbilityScores,
) {
  let totalPossibleHp = 0;

  hitDice.forEach((hitDie) => {
    const diceValues = hitDie.split("d");
    totalPossibleHp +=
      parseInt(diceValues[0] ?? "0", 10) *
      (parseInt(diceValues[1] ?? "0", 10) +
        getAbilityScoreModifier(Ability.CONSTITUTION, abilityScores));
  });
  return totalPossibleHp;
}
