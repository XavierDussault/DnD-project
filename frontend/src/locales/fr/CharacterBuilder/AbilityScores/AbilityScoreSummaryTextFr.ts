import AbilityScoreSummaryText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/AbilityScoreSummaryText";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { CharacterSubClassTextFr } from "../../Character/CharacterSubClassTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";
import { SpeciesNameTextFr } from "../Species/SpeciesNameTextFr";

export const AbilityScoreSummaryTextFr: AbilityScoreSummaryText = {
  totalScore: "Score total",
  modifier: "Modificateur",
  baseScore: "Score de base",
  bonus: "Bonus",
  setScore: "Score défini",
  stackingBonus: "Stacking Bonus",
  otherModifier: "Autres modificateurs",
  overrideScore: "Remplacer le score",
  equipmentNames: {
    ...EquipmentNameTextFr,
    ...ArmorCategoryTextFr,
    ...WeaponsTextFr,
    ...ToolsTextFr,
  },
    classesNames: {...CharacterClassTextFr, ...CharacterSubClassTextFr},
    speciesNames: SpeciesNameTextFr,
};
