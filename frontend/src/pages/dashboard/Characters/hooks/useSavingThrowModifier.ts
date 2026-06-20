import { useMemo } from "react";
import { getAbilityScoreModifier } from "~dtos/constants/utils/classes-utils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Ability } from "~dtos/enums/ability";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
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

  const abilityModifier = getAbilityScoreModifier(
    ability,
    character.abilityScores,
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
}
