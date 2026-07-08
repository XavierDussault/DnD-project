import { useMemo } from "react";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Ability } from "~dtos/enums/ability";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
import useCharacterEquippedItems from "./useCharacterEquippedItems";
import useProficiencyLevelModifier from "./useProficiencyLevelModifier";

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
        (magicBonus.score ?? 0) +
        (additionalBonus.score ?? 0),
    };
  }, [
    abilityModifier,
    proficiencyBonus,
    proficiencyLevel,
    magicBonus.score,
    additionalBonus.score,
    overrideScore.score,
    sheetProficiencyLevel,
  ]);
}
