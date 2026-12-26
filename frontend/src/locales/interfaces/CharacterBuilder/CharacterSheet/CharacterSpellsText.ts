import AbilityText from "../../Character/AbilityText";
import CharacterClassText from "../../Character/CharacterClassText";
import CharacterSubClassText from "../../Character/CharacterSubClassText";
import DamageTypeText from "../../Character/DamageTypeText";
import TimeUnitText from "../../Character/TimeUnitText";
import SpellCardText from "../ClassName/SpellManagement/SpellCardText";
import { AllEquipmentNamesText } from "../Equipment/EquipmentCardText";

export default interface CharacterSpellsText {
  spells: string;
  all: string;
  slots: string;
  pact: string;
  spellSlots: string;
  pactMagic: string;
  manageSpells: string;
  modifier: string;
  spellAttack: string;
  saveDc: string;
  searchLabel: string;
  searchPlaceholder: string;
  atWill: string;
  ritual: string;
  ki: string;
  cast: string;
  count: string;
  targets: string;
  extendedDuration: string;
  charges: string;
  feet: string;
  table: {
    name: string;
    time: string;
    range: string;
    hitAndDc: string;
    effect: string;
    noSpellsForLevel: string;
    notes: string;
  };
  spellCard: SpellCardText;
  classes: CharacterClassText & CharacterSubClassText;
  timeUnits: TimeUnitText;
  damageTypes: DamageTypeText;
  equipmentNames: AllEquipmentNamesText;
  abilityNames: AbilityText;
  emptyData: { title: string; description: string };
  emptySlideoverData: { title: string; description: string };
}
