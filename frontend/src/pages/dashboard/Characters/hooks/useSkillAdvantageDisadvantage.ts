import { useMemo } from "react";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem, Inventory } from "~dtos/dto/inventory";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import { getReferenceFeat } from "~dtos/utils/speciesUtils";
import { hasEquipmentDisadvantage } from "../../Equipment/utils/equipment-utils";
import useCharacterClasses from "./useCharacterClasses";

export default function useSkillAdvantageDisadvantage(
  character: Character,
  equippedItems: Inventory["items"],
  skill: Skill,
) {
  const characterClasses = useCharacterClasses(character);

  return useMemo(() => {
    const hasItemAdvantage = (item: EquipmentItem) => {
      const equipment = getReferenceEquipment(item);
      return (
        equipment?.skillAdvantage?.some((s) => s.name === skill.name) ?? false
      );
    };

    const hasItemDisadvantage = (item: EquipmentItem) => {
      const equipment = getReferenceEquipment(item);
      return (
        (equipment?.skillDisadvantage?.some((s) => s.name === skill.name) ||
          hasEquipmentDisadvantage(character, skill, equipment)) ??
        false
      );
    };

    const advantageItems = equippedItems
      .filter(hasItemAdvantage)
      .map(getReferenceEquipment)
      .filter((e) => e !== null);

    const disadvantageItems = equippedItems
      .filter(hasItemDisadvantage)
      .map(getReferenceEquipment)
      .filter((e) => e !== null);

    const classFeatures = characterClasses.flatMap((c) => c.unlockedFeatures);

    const advantageClassFeatures = classFeatures.filter(
      (feature) => feature.skillAdvantage?.some((s) => s.name === skill.name),
    );

    const featChoices = [
      character.choices.classSelection,
      character.choices.species,
    ]
      .flat()
      .filter((choice) => choice.id.includes("feats."));

    const resolvedFeats = featChoices
      .map((choice) => getReferenceFeat(choice.value))
      .filter((feat) => feat !== undefined);

    const advantageFeats = resolvedFeats.filter(
      (feat) => feat.skillAdvantage?.some((s) => s.name === skill.name),
    );

    return {
      hasAdvantage:
        advantageItems.length > 0 ||
        advantageClassFeatures.length > 0 ||
        advantageFeats.length > 0,
      hasDisadvantage: disadvantageItems.length > 0,
      advantageItems,
      disadvantageItems,
      advantageClassFeatures,
      advantageFeats,
    };
  }, [character, characterClasses, equippedItems, skill]);
}
