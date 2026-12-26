import AbilityScoreSummaryText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/AbilityScoreSummaryText";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { CharacterSubClassTextEn } from "../../Character/CharacterSubClassTextEn";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";
import { SpeciesNameTextEn } from "../Species/SpeciesNameTextEn";

export const AbilityScoreSummaryTextEn: AbilityScoreSummaryText = {
  totalScore: "Total Score",
  modifier: "Modifier",
  baseScore: "Base Score",
  bonus: "Bonus",
  setScore: "Set Score",
  stackingBonus: "Stacking Bonus",
  otherModifier: "Other Modifier",
  overrideScore: "Override Score",
  equipmentNames: {
    ...EquipmentNameTextEn,
    ...ArmorCategoryTextEn,
    ...WeaponsTextEn,
    ...ToolsTextEn,
  },
  classesNames: {...CharacterClassTextEn, ...CharacterSubClassTextEn},
  speciesNames: SpeciesNameTextEn,
};
