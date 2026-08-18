import CharacterClassText from "../../Character/CharacterClassText";
import CharacterSubClassText from "../../Character/CharacterSubClassText";
import ClassFeatureText from "../../Character/ClassFeatureText";
import DamageTypeText from "../../Character/DamageTypeText";
import FormsText from "../../FormsText";
import { AllEquipmentNamesText } from "../Equipment/EquipmentCardText";
import SpeciesFeatureNameText from "../Species/SpeciesFeatureNameText";
import ConditionText from "./ConditionText";
import DefenseTypeText from "./DefenseTypeText";

export default interface DefenseText {
  defenses: string;
  emptyDefenses: string;
  magicalSleepImmunity: string;
  diseaseImmunity: string;
  nonmagicalPhysical: (damageType: string) => string;
  fallBludgeoning: string;
  none: string;
  custom: string;
  damageTypeNames: DamageTypeText;
  conditionNames: ConditionText;
  equipmentNames: AllEquipmentNamesText;
  classNames: CharacterClassText & CharacterSubClassText;
  classFeaturesNames: ClassFeatureText;
  speciesFeaturesNames: SpeciesFeatureNameText;
  slideover: {
    customizationTitle: string;
    defenseType: string;
    resistances: string;
    immunities: string;
    vulnerabilities: string;
    defenseTypes: DefenseTypeText;
    selectOptions: FormsText;
    removeDefense: string;
    sourcePlaceholder: string;
  };
}
