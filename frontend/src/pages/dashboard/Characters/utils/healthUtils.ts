import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import {
  CharacterSheet,
  StoredCharacterSheet,
} from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { BuffName } from "~dtos/enums/buff-name";
import { FeatName } from "~dtos/enums/feat-name";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { getAverageHitDieValue, getLevelSum } from "./utils";

export interface ClassHitDieInfo {
  level: number;
  hitDie: number;
}

export function withCurrentHitPoints(
  characterSheet: StoredCharacterSheet,
  totalHitPoints: number,
): CharacterSheet {
  const { hitPoints } = characterSheet;
  return {
    ...characterSheet,
    hitPoints: {
      ...hitPoints,
      currentHP: hitPoints.currentHP ?? totalHitPoints,
    },
  };
}

export const calculateNewHitPoints = (
  characterSheetHitpoints: CharacterSheet["hitPoints"],
  hitPointsToAdd: number,
) =>
  characterSheetHitpoints.currentHP +
  (hitPointsToAdd > 0
    ? hitPointsToAdd
    : Math.min(hitPointsToAdd + characterSheetHitpoints.temporaryHP, 0));

function getCommonHpValues(
  character: Character,
  equippedItems: Inventory["items"],
  classesHitDice: ClassHitDieInfo[],
) {
  const constitutionModifier = getAbilityScoreModifier(
    Ability.CONSTITUTION,
    character.abilityScores,
    equippedItems,
  );

  const baseClass = classesHitDice[0];
  const firstLevelHp = baseClass ? baseClass.hitDie + constitutionModifier : 0;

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
    .some(
      (choice) =>
        choice?.value.includes(FeatName.TOUGH) ||
        character.additionalFeats.includes(FeatName.TOUGH),
    )
    ? levelSum * 2
    : 0;

  const berserkerAxeHp =
    equippedItems.filter(
      (item) => item.buff === BuffName.BERSERKER_AXE && item.isAttuned,
    ).length * levelSum;

  const optionnalModifiers =
    dwarvenToughnessHp +
    toughFeatureHp +
    draconicBloodlineSubclassHp +
    berserkerAxeHp;

  return {
    baseClass,
    constitutionModifier,
    firstLevelHp,
    optionnalModifiers,
  };
}

export function getFixedHp(
  character: Character,
  equippedItems: Inventory["items"],
  classesHitDice: ClassHitDieInfo[],
) {
  if (!classesHitDice.length) {
    return 0;
  }
  const { baseClass, constitutionModifier, firstLevelHp, optionnalModifiers } =
    getCommonHpValues(character, equippedItems, classesHitDice);

  const firstClassBonusHp = baseClass
    ? (baseClass.level - 1) *
      (Math.ceil(getAverageHitDieValue(baseClass.hitDie)) +
        constitutionModifier)
    : 0;

  const multiclasses = classesHitDice.slice(1);

  const multiClassBonusHp = multiclasses.reduce(
    (total, classInfo) =>
      total +
      classInfo.level *
        (Math.ceil(getAverageHitDieValue(classInfo.hitDie)) +
          constitutionModifier),
    0,
  );

  return (
    firstLevelHp + firstClassBonusHp + multiClassBonusHp + optionnalModifiers
  );
}

function getRolledHp(
  character: Character,
  equippedItems: Inventory["items"],
  classesHitDice: ClassHitDieInfo[],
): number {
  if (!classesHitDice.length) {
    return 0;
  }
  const levelSum = character.classes.reduce(
    (total, classLevel) => total + classLevel.level,
    0,
  );
  const { baseClass, constitutionModifier, firstLevelHp, optionnalModifiers } =
    getCommonHpValues(character, equippedItems, classesHitDice);

  if (baseClass) {
    return (
      (levelSum > 1
        ? character.healthPoints.rolledHp + levelSum * constitutionModifier
        : firstLevelHp) + optionnalModifiers
    );
  }
  return firstLevelHp + optionnalModifiers;
}

export function getMaxHitPoints(
  character: Character,
  equippedItems: Inventory["items"],
  classesHitDice: ClassHitDieInfo[],
): number {
  const hpModifierValue = character?.healthPoints.hpModifier ?? 0;

  const maxValue =
    (character?.preferences.hitPointType === HitPointsManagement.MANUAL
      ? getRolledHp(character, equippedItems, classesHitDice)
      : getFixedHp(character, equippedItems, classesHitDice)) + hpModifierValue;
  return maxValue > 0 ? maxValue : 1;
}

export function getTotalHitPoints(
  character: Character,
  equippedItems: Inventory["items"],
  classesHitDice: ClassHitDieInfo[],
): number {
  if (character?.healthPoints.overrideHp) {
    return character?.healthPoints.overrideHp;
  }
  const hpModifierValue = character?.healthPoints.hpModifier ?? 0;

  const maxValue =
    (character?.preferences.hitPointType === HitPointsManagement.MANUAL
      ? getRolledHp(character, equippedItems, classesHitDice)
      : getFixedHp(character, equippedItems, classesHitDice)) + hpModifierValue;
  return maxValue > 0 ? maxValue : 1;
}

export function getTotalAverageHp(
  character: Character,
  equippedItems: Inventory["items"],
  classesHitDice: ClassHitDieInfo[],
) {
  const { baseClass, constitutionModifier, firstLevelHp, optionnalModifiers } =
    getCommonHpValues(character, equippedItems, classesHitDice);

  const firstClassBonusHp = baseClass
    ? Math.floor(
        (baseClass.level - 1) *
          (getAverageHitDieValue(baseClass.hitDie) + constitutionModifier),
      )
    : 0;

  const multiclasses = classesHitDice.slice(1);

  const multiClassBonusHp = multiclasses.reduce(
    (total, classInfo) =>
      total +
      Math.floor(
        classInfo.level *
          (getAverageHitDieValue(classInfo.hitDie) + constitutionModifier),
      ),
    0,
  );

  return (
    firstLevelHp + firstClassBonusHp + multiClassBonusHp + optionnalModifiers
  );
}

// Inchangées : ne dépendent que de character.hitDice (déjà des strings sur
// le personnage), aucun lookup de classe requis.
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

export function getTotalPossibleRolledHp(hitDice: ClassHitDieInfo[]) {
  return hitDice.reduce(
    (total, { level, hitDie }) => total + level * hitDie,
    0,
  );
}

export function getTotalPossibleHp(
  character: Character,
  equippedItems: Inventory["items"],
  classesHitDice: ClassHitDieInfo[],
) {
  const { constitutionModifier, optionnalModifiers } = getCommonHpValues(
    character,
    equippedItems,
    classesHitDice,
  );

  return (
    sumHitDice(
      character.hitDice,
      (count, die) => count * (die + constitutionModifier),
    ) + optionnalModifiers
  );
}
