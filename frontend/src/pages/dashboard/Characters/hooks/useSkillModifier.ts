import { useMemo } from "react";
import { Skill } from "~dtos/constants/skills";
import { getAbilityScoreModifier } from "~dtos/constants/utils/classes-utils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
import useCharacterClasses from "./useCharacterClasses";

export default function useSkillModifier(
  character: Character,
  characterSheet: CharacterSheet,
  skill: Skill,
) {
  const characterClasses = useCharacterClasses(character);

  const {
    additionalBonus,
    magicBonus,
    overrideScore,
    statOverride,
    proficiencyLevel: sheetProficiencyLevel,
  } = characterSheet.skills[skill.name];

  const skillAbility = statOverride.ability ?? skill.modifier;
  const abilityModifier = getAbilityScoreModifier(
    skillAbility,
    character.abilityScores,
  );

  const isProficient = useMemo(
    () => character.proficiencies.skills.includes(skill),
    [character.proficiencies.skills, skill],
  );

  const isHalfProficient = characterClasses.some((classInfo) =>
    classInfo.unlockedFeatures.some(
      (feature) => feature.name === ClassFeatureName.JACK_OF_ALL_TRADES,
    ),
  );

  const hasExpertise = character.choices.classSelection.some(
    (choice) => choice.id.includes("expertise") && choice.value === skill.name,
  );

  const proficiencyLevel = useMemo(() => {
    if (sheetProficiencyLevel?.level) {
      return sheetProficiencyLevel.level;
    }

    if (hasExpertise) {
      return ProficiencyLevel.EXPERTISE;
    }
    if (isProficient) {
      return ProficiencyLevel.PROFICIENT;
    }

    if (isHalfProficient) {
      return ProficiencyLevel.HALF_PROFICIENT;
    }
    return ProficiencyLevel.NOT_PROFICIENT;
  }, [hasExpertise, isHalfProficient, isProficient, sheetProficiencyLevel]);

  const overrided = Boolean(magicBonus.score || additionalBonus.score);
  const proficiencyLevelOverrided = Boolean(sheetProficiencyLevel?.level);
  const abilityOverride = Boolean(statOverride.ability);

  if (overrideScore.score) {
    return {
      skillAbility,
      proficiencyLevel,
      proficiencyLevelOverrided,
      abilityOverride,
      modifier: overrideScore.score,
      overrided: true,
    };
  }

  let proficiencyBonus = 0;
  if (proficiencyLevel === ProficiencyLevel.EXPERTISE) {
    proficiencyBonus = character.proficiencyBonus * 2;
  } else if (proficiencyLevel === ProficiencyLevel.PROFICIENT) {
    proficiencyBonus = character.proficiencyBonus;
  } else if (proficiencyLevel === ProficiencyLevel.HALF_PROFICIENT) {
    proficiencyBonus = Math.floor(character.proficiencyBonus / 2);
  }

  return {
    skillAbility,
    proficiencyLevel,
    proficiencyLevelOverrided,
    abilityOverride,
    overrided,
    modifier:
      abilityModifier +
      proficiencyBonus +
      (magicBonus.score ?? 0) +
      (additionalBonus.score ?? 0),
  };
}
