import DefenseText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/DefenseText";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { ClassFeatureTextEn } from "../../Character/CharacterFeatureTextEn";
import { CharacterSubClassTextEn } from "../../Character/CharacterSubClassTextEn";
import { DamageTypeTextEn } from "../../Character/DamageTypeTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";
import { SpeciesFeatureNameTextEn } from "../Species/SpeciesFeatureNameTextEn";
import { ConditionTextEn } from "./ConditionTextEn";
import { DefenseTypeTextEn } from "./DefenseTypeTextEn";

export const DefenseTextEn: DefenseText = {
  equipmentNames: {
    ...EquipmentNameTextEn,
    ...ArmorCategoryTextEn,
    ...WeaponsTextEn,
    ...ToolsTextEn,
  },
  defenses: "Defenses",
  emptyDefenses: "Resistances, Immunities, or Vulnerabilities",
  magicalSleepImmunity: "Magical Sleep",
  diseaseImmunity: "Disease",
  nonmagicalPhysical: (damageType: string) =>
    `${damageType} from non magical attacks`,
  fallBludgeoning: "Bludgeoning damage from falling",
  none: "None",
  custom: "Custom",
  classNames: { ...CharacterClassTextEn, ...CharacterSubClassTextEn },
  classFeaturesNames: ClassFeatureTextEn,
  conditionNames: ConditionTextEn,
  damageTypeNames: DamageTypeTextEn,
  speciesFeaturesNames: SpeciesFeatureNameTextEn,
  slideover: {
    customizationTitle: "Customize",
    sourcePlaceholder: "Enter Source Notes...",
    defenseType: "Defense Type",
    resistances: "Resistances",
    immunities: "Immunities",
    vulnerabilities: "Vulnerabilities",
    removeDefense: "Remove Defense",
    defenseTypes: DefenseTypeTextEn,
    selectOptions: FormsTextEn,
  },
};
