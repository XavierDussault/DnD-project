import CharacterClassText from "../../Character/CharacterClassText";
import CharacterSubClassText from "../../Character/CharacterSubClassText";
import { AllEquipmentNamesText } from "../Equipment/EquipmentCardText";
import SpeciesNameText from "../Species/SpeciesNameText";

export default interface AbilityScoreSummaryText {
  totalScore: string;
  modifier: string;
  baseScore: string;
  bonus: string;
  setScore: string;
  stackingBonus: string;
  otherModifier: string;
  overrideScore: string;
  equipmentNames: AllEquipmentNamesText;
  classesNames: CharacterClassText & CharacterSubClassText;
  speciesNames: SpeciesNameText;
}
