import { useMemo } from "react";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import {
  getClassLevel,
  getChargesFromModifier,
} from "~dtos/constants/utils/classes-utils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
import { getTotalEquipmentBonus } from "~dtos/utils/equipmentUtils";
import useCharacterEquippedItems from "./useCharacterEquippedItems";
import useProficiencyLevelModifier from "./useProficiencyLevelModifier";

const AURA_OF_PROTECTION_LEVEL = 6;

export default function useSavingThrowModifier(
  character: Character,
  characterSheet: CharacterSheet,
  ability: Ability,
) {
  const {
    additionalBonus,
    magicBonus,
    overrideScore,
    proficiencyLevel: sheetProficiencyLevel,
  } = characterSheet.savingThrows[ability];

  const { equippedItems } = useCharacterEquippedItems(character);

  const abilityModifier = useMemo(
    () =>
      getAbilityScoreModifier(ability, character.abilityScores, equippedItems),
    [ability, character.abilityScores, equippedItems],
  );

  const isProficient = useMemo(
    () => character.proficiencies.savingThrows.includes(ability),
    [character.proficiencies.savingThrows, ability],
  );

  const proficiencyLevel = useMemo(() => {
    if (sheetProficiencyLevel?.level) {
      return sheetProficiencyLevel.level;
    }

    if (isProficient) {
      return ProficiencyLevel.PROFICIENT;
    }

    return ProficiencyLevel.NOT_PROFICIENT;
  }, [isProficient, sheetProficiencyLevel]);

  const proficiencyBonus = useProficiencyLevelModifier(
    proficiencyLevel,
    character,
    equippedItems,
  );

  const auraOfProtectionBonus = useMemo(() => {
    const hasAura =
      getClassLevel(character, ClassName.PALADIN) >= AURA_OF_PROTECTION_LEVEL;
    return hasAura
      ? getChargesFromModifier(character, Ability.CHARISMA, equippedItems)
      : 0;
  }, [character, equippedItems]);

  const equipmentBonus = useMemo(
    () => getTotalEquipmentBonus(equippedItems, "savingThrowBonus"),
    [equippedItems],
  );

  return useMemo(() => {
    const overrided = Boolean(magicBonus.score || additionalBonus.score);
    const proficiencyLevelOverrided = Boolean(sheetProficiencyLevel?.level);

    if (overrideScore.score) {
      return {
        proficiencyLevel,
        proficiencyLevelOverrided,
        modifier: overrideScore.score,
        overrided: true,
      };
    }

    return {
      proficiencyLevel,
      proficiencyLevelOverrided,
      overrided,
      modifier:
        abilityModifier +
        proficiencyBonus +
        equipmentBonus +
        auraOfProtectionBonus +
        (magicBonus.score ?? 0) +
        (additionalBonus.score ?? 0),
    };
  }, [
    abilityModifier,
    proficiencyBonus,
    equipmentBonus,
    auraOfProtectionBonus,
    proficiencyLevel,
    magicBonus.score,
    additionalBonus.score,
    overrideScore.score,
    sheetProficiencyLevel,
  ]);
}
