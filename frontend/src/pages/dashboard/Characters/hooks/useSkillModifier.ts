import { useMemo } from "react";
import { Skill } from "~dtos/constants/skills";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import useCharacterClasses from "./useCharacterClasses";
import useProficiencyLevelModifier from "./useProficiencyLevelModifier";
import useSkillAdvantageDisadvantage from "./useSkillAdvantageDisadvantage";

const EXPERTISE_CHOICES = [
  "expertise",
  SubClassFeatureName.BLESSINGS_OF_KNOWLEDGE,
];

export default function useSkillModifier(
  character: Character,
  characterSheet: CharacterSheet,
  equippedItems: Inventory["items"],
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

  const { hasAdvantage, hasDisadvantage } = useSkillAdvantageDisadvantage(
    character,
    characterSheet,
    equippedItems,
    skill,
  );

  const skillAbility = statOverride.ability ?? skill.modifier;
  const abilityModifier = getAbilityScoreModifier(
    skillAbility,
    character.abilityScores,
    equippedItems,
  );

  const isProficient = useMemo(
    () => character.proficiencies.skills.some((s) => s.name === skill.name),
    [character.proficiencies.skills, skill],
  );

  const isHalfProficient = characterClasses.some((classInfo) =>
    classInfo.unlockedFeatures.some(
      (feature) => feature.name === ClassFeatureName.JACK_OF_ALL_TRADES,
    ),
  );

  const hasExpertise = character.choices.classSelection.some(
    ({ id, value }) =>
      value === skill.name &&
      EXPERTISE_CHOICES.some((expertiseChoice) => id.includes(expertiseChoice)),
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

  const proficiencyBonus = useProficiencyLevelModifier(
    proficiencyLevel,
    character,
    equippedItems,
  );

  const equipmentItemsBonus = useMemo(() => {
    return equippedItems.reduce((totalBonus, item) => {
      const equipment = getActiveEquipment(item);
      const skillBonus = equipment?.abilitiesBonus?.find(
        (bonus) => bonus.ability === skillAbility,
      )?.bonus;
      return totalBonus + (skillBonus ?? 0);
    }, 0);
  }, [equippedItems, skillAbility]);

  const overrided = Boolean(magicBonus.score || additionalBonus.score);
  const proficiencyLevelOverrided = Boolean(sheetProficiencyLevel?.level);
  const abilityOverride = Boolean(statOverride.ability);

  if (overrideScore.score) {
    return {
      skillAbility,
      proficiencyLevel,
      proficiencyLevelOverrided,
      abilityOverride,
      hasAdvantage,
      hasDisadvantage,
      modifier: overrideScore.score,
      overrided: true,
    };
  }

  return {
    skillAbility,
    proficiencyLevel,
    proficiencyLevelOverrided,
    abilityOverride,
    overrided,
    hasAdvantage,
    hasDisadvantage,
    modifier:
      abilityModifier +
      proficiencyBonus +
      equipmentItemsBonus +
      (magicBonus.score ?? 0) +
      (additionalBonus.score ?? 0),
  };
}
