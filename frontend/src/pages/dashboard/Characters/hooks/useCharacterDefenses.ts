import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { DRACONIC_ANCESTRIES } from "~dtos/enums/draconic-ancestry/draconicAncestry";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { getChosenOptions } from "~dtos/utils/commonUtils";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import { groupCharacterDefenses } from "../utils/defenseUtils";
import useCharacterClasses from "./useCharacterClasses";
import useCharacterSpecies from "./useCharacterSpecies";

export default function useCharacterDefenses(
  character: Character,
  characterSheet: CharacterSheet,
  equippedItems: Inventory["items"],
  text: CharacterSheetText["defenses"],
  lang: string,
) {
  const {
    speciesFeatures,
    magicalSleepImmunityFeature,
    diseaseImmunityFeature,
  } = useCharacterSpecies(character);

  const resistantSpeciesFeatures = useMemo(() => {
    const chosenColors = getChosenOptions(
      character,
      SpeciesFeatureName.DRACONIC_ANCESTRY,
    );
    const damageResistance = DRACONIC_ANCESTRIES.filter(({ color }) =>
      chosenColors.has(color),
    ).map(({ damageType }) => ({ type: damageType }));

    return speciesFeatures.map((feature) =>
      feature.name === SpeciesFeatureName.DRACONIC_ANCESTRY
        ? { ...feature, damageResistance }
        : feature,
    );
  }, [character, speciesFeatures]);

  const classLevels = useCharacterClasses(character);

  const mappedEquipment = useMemo(
    () =>
      equippedItems
        .map((item) => getActiveEquipment(item))
        .filter((equipment) => equipment !== null),
    [equippedItems],
  );

  const damageResistanceEquipment = useMemo(
    () => mappedEquipment.filter((equipment) => equipment.damageResistance),
    [mappedEquipment],
  );
  const damageImmunityEquipment = useMemo(
    () => mappedEquipment.filter((equipment) => equipment.damageImmunity),
    [mappedEquipment],
  );
  const damageVulnerabilityEquipment = useMemo(
    () => mappedEquipment.filter((equipment) => equipment.damageVulnerability),
    [mappedEquipment],
  );
  const conditionImmunityEquipment = useMemo(
    () => mappedEquipment.filter((equipment) => equipment.conditionImmunity),
    [mappedEquipment],
  );
  const diseaseImmunityEquipment = useMemo(
    () => mappedEquipment.filter((equipment) => equipment.diseaseImmunity),
    [mappedEquipment],
  );

  return useMemo(
    () =>
      groupCharacterDefenses({
        customDefenses: characterSheet.defenses,
        damageResistanceEquipment,
        damageImmunityEquipment,
        damageVulnerabilityEquipment,
        conditionImmunityEquipment,
        diseaseImmunityEquipment,
        speciesFeatures: resistantSpeciesFeatures,
        magicalSleepImmunityFeature,
        diseaseImmunityFeature,
        text,
        lang,
        classLevels: classLevels.map((cl) => ({
          characterClass: cl.characterClass,
          subClass: cl.subClass,
          unlockedFeatures: cl.unlockedFeatures,
          level: cl.classLevel.level,
        })),
      }),
    [
      characterSheet.defenses,
      damageResistanceEquipment,
      damageImmunityEquipment,
      damageVulnerabilityEquipment,
      conditionImmunityEquipment,
      diseaseImmunityEquipment,
      classLevels,
      resistantSpeciesFeatures,
      magicalSleepImmunityFeature,
      diseaseImmunityFeature,
      text,
      lang,
    ],
  );
}
