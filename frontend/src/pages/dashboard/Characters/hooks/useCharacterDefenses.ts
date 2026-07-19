import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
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

  const classLevels = useCharacterClasses(character);

  const mappedEquipment = useMemo(
    () =>
      equippedItems
        .map((item) => getReferenceEquipment(item))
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
        speciesFeatures,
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
      speciesFeatures,
      magicalSleepImmunityFeature,
      diseaseImmunityFeature,
      text,
      lang,
    ],
  );
}
