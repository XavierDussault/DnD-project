import { SubClass } from "~dtos/constants/classes/character-class";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { findReferenceSpell } from "~dtos/utils/spellsUtils";

export const useSubClassSpells = (
  classLevel: ClassLevel,
  subClass?: SubClass,
  character?: Character,
) => {
  const spellsUpgades = subClass?.spellsUpgrades ?? [];

  const additionalCantrips =
    character?.choices.classSelection
      .filter((choice) => choice.id.includes(SubClassFeatureName.BONUS_CANTRIP))
      .map((choice) => findReferenceSpell(choice.value as SpellName))
      .filter((spell) => spell !== undefined) ?? [];

  const leanedSpells = spellsUpgades
    .filter(
      (upgrade) =>
        upgrade.action === "learn" && upgrade.level <= classLevel.level,
    )
    .flatMap((upgrade) =>
      upgrade.spells.map((spellName) => findReferenceSpell(spellName)),
    )
    .filter((spell) => spell !== undefined);

  const expendableSpells = spellsUpgades
    .filter(
      (upgrade) =>
        upgrade.action === "expend" && upgrade.level <= classLevel.level,
    )
    .flatMap((upgrade) =>
      upgrade.spells.map((spellName) => findReferenceSpell(spellName)),
    )
    .filter((spell) => spell !== undefined);

  return { leanedSpells, expendableSpells, additionalCantrips };
};
