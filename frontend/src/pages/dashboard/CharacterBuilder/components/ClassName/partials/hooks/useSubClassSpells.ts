import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SubClass } from "~dtos/types/character-class.type";
import Spell from "~dtos/types/spell.type";
import {
  equalsSpell,
  filterHigherLevels,
  filterSpellClass,
  findMaxSpellLevel,
  findReferenceSpell,
} from "~dtos/utils/spellsUtils";

export const useSubClassSpells = (
  classLevel: ClassLevel,
  subClass?: SubClass,
  character?: Character,
) => {
  const spellsUpgrades = subClass?.spellsUpgrades ?? [];

  const additionalCantrips =
    character?.choices.classSelection
      .filter((choice) => choice.id.includes(SubClassFeatureName.BONUS_CANTRIP))
      .map((choice) => findReferenceSpell(choice.value as SpellName))
      .filter((spell) => spell !== undefined) ?? [];

  const additionalSpells =
    character?.choices.classSelection
      .filter((choice) => choice.id.includes("spell."))
      .map((choice) => findReferenceSpell(choice.value as SpellName))
      .filter((spell) => spell !== undefined)
      .filter(
        (spell) =>
          !character.spells.some((characterSpell) =>
            equalsSpell(spell, characterSpell),
          ),
      ) ?? [];

  const learnedSpells = spellsUpgrades
    .filter(
      (upgrade) =>
        upgrade.action === "learn" && upgrade.level <= classLevel.level,
    )
    .flatMap((upgrade) =>
      upgrade.spells.map((spellName) => findReferenceSpell(spellName)),
    )
    .filter((spell) => spell !== undefined);

  const expendableSpells = spellsUpgrades
    .filter(
      (upgrade) =>
        upgrade.action === "expend" && upgrade.level <= classLevel.level,
    )
    .flatMap((upgrade) =>
      upgrade.spells.map((spellName) => findReferenceSpell(spellName)),
    )
    .filter((spell) => spell !== undefined);

  let subClassSpells: Spell[] = [];

  if (
    subClass?.name === SubClassName.ELDRITCH_KNIGHT ||
    subClass?.name === SubClassName.ARCANE_TRICKSTER
  ) {
    const maxSpellLevel = subClass
      ? findMaxSpellLevel(subClass, classLevel.level, true)
      : -1;

    subClassSpells = ALL_SPELLS.filter(
      (spell) =>
        filterHigherLevels(spell, maxSpellLevel) &&
        filterSpellClass(spell, ClassName.WIZARD),
    );
  }

  return {
    learnedSpells,
    expendableSpells,
    additionalCantrips,
    additionalSpells,
    subClassSpells,
  };
};
