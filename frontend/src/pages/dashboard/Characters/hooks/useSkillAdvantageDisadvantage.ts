import { useMemo } from "react";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { EquipmentItem, Inventory } from "~dtos/dto/inventory";
import { Condition } from "~dtos/enums/conditions";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import { getReferenceFeat } from "~dtos/utils/speciesUtils";
import { getDistinctFeatures } from "../../CharacterBuilder/components/ClassName/utils/classUtils";
import { hasEquipmentDisadvantage } from "../../Equipment/utils/equipment-utils";
import useCharacterClasses from "./useCharacterClasses";
import useCharacterConditions from "./useCharacterConditions";

export default function useSkillAdvantageDisadvantage(
  character: Character,
  characterSheet: CharacterSheet,
  equippedItems: Inventory["items"],
  skill: Skill,
) {
  const characterClasses = useCharacterClasses(character);
  const { activeConditions, exhaustionLevel } =
    useCharacterConditions(characterSheet);

  return useMemo(() => {
    const hasItemAdvantage = (item: EquipmentItem) => {
      const equipment = getActiveEquipment(item);
      return (
        equipment?.skillAdvantage?.some((s) => s.name === skill.name) ?? false
      );
    };

    const hasItemDisadvantage = (item: EquipmentItem) => {
      const equipment = getActiveEquipment(item);
      return (
        (equipment?.skillDisadvantage?.some((s) => s.name === skill.name) ||
          hasEquipmentDisadvantage(
            character,
            characterSheet,
            skill,
            equipment,
          )) ??
        false
      );
    };

    const advantageItems = equippedItems
      .filter(hasItemAdvantage)
      .map(getActiveEquipment)
      .filter((e) => e !== null);

    const disadvantageItems = equippedItems
      .filter(hasItemDisadvantage)
      .map(getActiveEquipment)
      .filter((e) => e !== null);

    const classFeatures = getDistinctFeatures(
      characterClasses.flatMap((c) => c.unlockedFeatures),
    );

    const advantageClassFeatures = classFeatures.filter(
      (feature) => feature.skillAdvantage?.some((s) => s.name === skill.name),
    );

    const featChoices = [
      character.choices.classSelection,
      character.choices.species,
    ]
      .flat()
      .filter((choice) => choice.id.includes("feats."))
      .map((choice) => choice.value);

    const resolvedFeats = [...character.additionalFeats, ...featChoices]
      .map((featName) => getReferenceFeat(featName))
      .filter((feat) => feat !== undefined);

    const advantageFeats = resolvedFeats.filter(
      (feat) => feat.skillAdvantage?.some((s) => s.name === skill.name),
    );

    const hasConditionDisadvantage =
      activeConditions.some((condition) =>
        [Condition.FRIGHTENED, Condition.POISONED].includes(condition),
      ) || exhaustionLevel > 0;

    return {
      hasAdvantage:
        advantageItems.length > 0 ||
        advantageClassFeatures.length > 0 ||
        advantageFeats.length > 0,
      hasDisadvantage: disadvantageItems.length > 0 || hasConditionDisadvantage,
      advantageItems,
      disadvantageItems,
      advantageClassFeatures,
      advantageFeats,
      hasConditionDisadvantage,
    };
  }, [
    equippedItems,
    characterClasses,
    character,
    activeConditions,
    exhaustionLevel,
    skill,
    characterSheet,
  ]);
}
