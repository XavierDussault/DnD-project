import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { Condition } from "~dtos/enums/conditions";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import { getReferenceFeat } from "~dtos/utils/speciesUtils";
import { getDistinctFeatures } from "../../CharacterBuilder/components/ClassName/utils/classUtils";
import { isAbilityWithEquipmentDisadvantage } from "../../Equipment/utils/equipment-utils";
import { groupSavingThrowModifiers } from "../utils/skillsUtils";
import useCharacterClasses from "./useCharacterClasses";
import useCharacterConditions from "./useCharacterConditions";
import useCharacterSpecies from "./useCharacterSpecies";

export default function useSavingThrowsAdvantageDisadvantage(
  character: Character,
  characterSheet: CharacterSheet,
  equippedItems: Inventory["items"],
  text: CharacterSheetText["savingThrows"],
  lang: string,
) {
  const characterClasses = useCharacterClasses(character);
  const { speciesFeatures } = useCharacterSpecies(character);

  const { activeConditions, exhaustionLevel } =
    useCharacterConditions(characterSheet);

  return useMemo(() => {
    const hasItemAdvantage = (equipment: Equipment) => {
      return (
        equipment.spellSavingThrowAdvantage ||
        equipment.spellAndMagicAdvantage ||
        equipment.conditionAdvantage?.length
      );
    };

    const hasItemBonus = (equipment: Equipment) => {
      return equipment.savingThrowBonus;
    };

    const hasItemDisadvantage = (equipment: Equipment) => {
      return (
        isAbilityWithEquipmentDisadvantage(
          character,
          characterSheet,
          Ability.DEXTERITY,
          equipment,
        ) ||
        isAbilityWithEquipmentDisadvantage(
          character,
          characterSheet,
          Ability.STRENGTH,
          equipment,
        )
      );
    };

    const resolvedEquipment = equippedItems
      .map(getActiveEquipment)
      .filter((e) => e !== null);

    const advantageItems = resolvedEquipment.filter(hasItemAdvantage);

    const disadvantageItems = resolvedEquipment.filter(hasItemDisadvantage);

    const bonusItems = resolvedEquipment.filter(hasItemBonus);

    const classFeatures = getDistinctFeatures(
      characterClasses.flatMap((c) => c.unlockedFeatures),
    );

    const advantageClassFeatures = classFeatures.filter(
      (feature) =>
        feature.conditionAdvantage?.length ||
        feature.savingThrowAdvantage?.length,
    );

    const advantageSpeciesFeatures = speciesFeatures.filter(
      (feature) =>
        feature.conditionAdvantage?.length ||
        feature.savingThrowAdvantage?.length,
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
      (feat) => feat.savingThrowAdvantage?.length,
    );

    const isRestrained = activeConditions.includes(Condition.RESTRAINED);
    const hasExhaustionDisadvantage = exhaustionLevel >= 3;

    const modifierEntries = groupSavingThrowModifiers(
      advantageItems,
      disadvantageItems,
      bonusItems,
      advantageClassFeatures,
      advantageSpeciesFeatures,
      advantageFeats,
      isRestrained,
      hasExhaustionDisadvantage,
      exhaustionLevel,
      text,
      lang,
    );

    return {
      modifierEntries,
      hasAdvantage:
        advantageItems.length > 0 ||
        advantageClassFeatures.length > 0 ||
        advantageSpeciesFeatures.length > 0 ||
        advantageFeats.length > 0,
      hasDisadvantage: disadvantageItems.length > 0,
      hasBonus: bonusItems.length > 0,
    };
  }, [
    equippedItems,
    characterClasses,
    speciesFeatures,
    character,
    activeConditions,
    exhaustionLevel,
    text,
    lang,
    characterSheet,
  ]);
}
