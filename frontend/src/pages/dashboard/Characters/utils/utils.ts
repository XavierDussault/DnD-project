import { getAbilityScoreModifier } from "~dtos/constants/utils/classes-utils";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { FeatName } from "~dtos/enums/feat-name";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";
import { MoneyType } from "~dtos/enums/money-type";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { findReferenceClass } from "~dtos/utils/classNameUtils";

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

function getCommonHpValues(character: Character) {
  const constitutionModifier = getAbilityScoreModifier(
    Ability.CONSTITUTION,
    character.abilityScores,
  );
  const baseClass = character.classes[0];
  let firstLevelHp = 0;
  if (baseClass) {
    const matchingBaseClass = findReferenceClass(
      baseClass.name,
      baseClass.edition,
    );

    const baseHitDie = matchingBaseClass ? matchingBaseClass.hitDie : 0;
    firstLevelHp = matchingBaseClass ? baseHitDie + constitutionModifier : 0;
  }

  const levelSum = getLevelSum(character);

  const dwarvenToughnessHp =
    character?.species?.name === SpeciesName.HILL_DWARF ? levelSum : 0;

  const draconicBloodlineSubclassHp = character?.choices.classSelection.some(
    (choice) => choice?.value.includes(SubClassName.DRACONIC_BLOODLINE),
  )
    ? levelSum
    : 0;

  const toughFeatureHp = [
    character?.choices.classSelection,
    character?.choices.background,
    character?.choices.species,
  ]
    .flat()
    .some((choice) => choice?.value.includes(FeatName.TOUGH))
    ? levelSum * 2
    : 0;

  const optionnalModifiers =
    dwarvenToughnessHp + toughFeatureHp + draconicBloodlineSubclassHp;

  return {
    baseClass,
    constitutionModifier,
    firstLevelHp,
    optionnalModifiers,
  };
}

export function getFixedHp(character?: Character) {
  if (!character?.classes) {
    return 0;
  }
  const { baseClass, constitutionModifier, firstLevelHp, optionnalModifiers } =
    getCommonHpValues(character);

  const matchingBaseClass = baseClass
    ? findReferenceClass(baseClass.name, baseClass.edition)
    : undefined;
  const baseHitDie = matchingBaseClass ? matchingBaseClass.hitDie : 0;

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

  return (
    firstLevelHp + firstClassBonusHp + multiClassBonusHp + optionnalModifiers
  );
}

export function getRolledHp(character: Character): number {
  if (!character?.classes) {
    return 0;
  }
  const levelSum = character.classes.reduce(
    (total, classLevel) => total + classLevel.level,
    0,
  );
  const { baseClass, constitutionModifier, firstLevelHp, optionnalModifiers } =
    getCommonHpValues(character);
  if (baseClass) {
    return (
      (baseClass.level > 1
        ? character.healthPoints.rolledHp + levelSum * constitutionModifier
        : firstLevelHp) + optionnalModifiers
    );
  }
  return firstLevelHp + optionnalModifiers;
}

export function getMaxHitPoints(character: Character): number {
  if (character?.healthPoints.overrideHp) {
    return character?.healthPoints.overrideHp;
  }
  const hpModifierValue = character?.healthPoints.hpModifier ?? 0;

  const maxValue =
    (character?.preferences.hitPointType === HitPointsManagement.MANUAL
      ? getRolledHp(character)
      : getFixedHp(character)) + hpModifierValue;
  return maxValue > 0 ? maxValue : 1;
}

export function getTotalAverageHp(character?: Character) {
  if (!character) {
    return 0;
  }
  const { baseClass, constitutionModifier, firstLevelHp, optionnalModifiers } =
    getCommonHpValues(character);

  const matchingBaseClass = baseClass
    ? findReferenceClass(baseClass.name, baseClass.edition)
    : undefined;
  const baseHitDie = matchingBaseClass ? matchingBaseClass.hitDie : 0;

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

  return (
    firstLevelHp + firstClassBonusHp + multiClassBonusHp + optionnalModifiers
  );
}

function sumHitDice(
  hitDice: string[],
  transform: (count: number, die: number) => number,
): number {
  return hitDice.reduce((total, hitDie) => {
    const [countStr, dieStr] = hitDie.split("d");
    const count = Number.parseInt(countStr ?? "0", 10);
    const die = Number.parseInt(dieStr ?? "0", 10);
    return total + transform(count, die);
  }, 0);
}

export function getTotalPossibleRolledHp(hitDice: string[]) {
  return sumHitDice(hitDice, (count, die) => count * die);
}

export function getTotalPossibleHp(character: Character) {
  const { constitutionModifier, optionnalModifiers } =
    getCommonHpValues(character);

  return (
    sumHitDice(
      character.hitDice,
      (count, die) => count * (die + constitutionModifier),
    ) + optionnalModifiers
  );
}

export function getTotalInGoldPieces(currency?: Record<MoneyType, number>) {
  if (!currency) {
    return 0;
  }

  const cp = currency[MoneyType.COPPER] ?? 0;
  const sp = currency[MoneyType.SILVER] ?? 0;
  const ep = currency[MoneyType.ELECTRUM] ?? 0;
  const gp = currency[MoneyType.GOLD] ?? 0;
  const pp = currency[MoneyType.PLATINUM] ?? 0;

  return Math.floor(gp + (cp / 100) + (sp / 10) + (ep / 2) + (pp * 10));
}
