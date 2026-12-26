import DefenseText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/DefenseText";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { ClassFeatureTextFr } from "../../Character/CharacterFeatureTextFr";
import { CharacterSubClassTextFr } from "../../Character/CharacterSubClassTextFr";
import { DamageTypeTextFr } from "../../Character/DamageTypeTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";
import { SpeciesFeatureNameTextFr } from "../Species/SpeciesFeatureNameTextFr";
import { ConditionTextFr } from "./ConditionTextFr";
import { DefenseTypeTextFr } from "./DefenseTypeTextFr";

export const DefenseTextFr: DefenseText = {
  equipmentNames: {
    ...EquipmentNameTextFr,
    ...ArmorCategoryTextFr,
    ...WeaponsTextFr,
    ...ToolsTextFr,
  },
  defenses: "Défenses",
  emptyDefenses: "Résistances, Immunités, ou Vulnérabilités",
  magicalSleepImmunity: "Sommeil magique",
  diseaseImmunity: "Maladie",
  nonmagicalPhysical: (damageType: string) =>
    `${damageType} d'attaques non magiques`,
  fallBludgeoning: "Dégâts contondants de chute",
  none: "Aucune",
  custom: "Personnalisée",
  classNames: { ...CharacterClassTextFr, ...CharacterSubClassTextFr },
  classFeaturesNames: ClassFeatureTextFr,
  conditionNames: ConditionTextFr,
  damageTypeNames: DamageTypeTextFr,
  speciesFeaturesNames: SpeciesFeatureNameTextFr,
  slideover: {
    customizationTitle: "Personnaliser",
    sourcePlaceholder: "Notes de la source...",
    defenseType: "Type de défense",
    resistances: "Résistances",
    immunities: "Immunitiés",
    vulnerabilities: "Vulnérabilités",
    removeDefense: "Supprimer la défense",
    defenseTypes: DefenseTypeTextFr,
    selectOptions: FormsTextFr,
  },
};
