import SkillsText from "../SkillsText";
import AbilitiesText from "./AbilitiesText";
import ActionsText from "./ActionsText";
import ArmorClassText from "./ArmorClassText";
import CharacterBackgroundText from "./CharacterBackgroundText";
import CharacterInventoryText from "./CharacterInventoryText";
import CharacterNotesText from "./CharacterNotesText";
import CharacterSpellsText from "./CharacterSpellsText";
import ConditionEntries from "./ConditionEntries";
import ConditionsText from "./ConditionsText";
import DefenseText from "./DefenseText";
import HeroicInspirationText from "./HeroicInspirationText";
import HitPointsText from "./HitPointsText ";
import InitiativeText from "./InitiativeText";
import ProficienciesText from "./ProficienciesText";
import ProficiencyBonusText from "./ProficiencyBonusText";
import SavingThrowsText from "./SavingThrowsText";
import SensesText from "./SensesText";
import SpeedText from "./SpeedText";

export default interface CharacterSheetText {
  hitPoints: HitPointsText;
  proficiencyBonus: ProficiencyBonusText;
  heroicInspiration: HeroicInspirationText;
  initiative: InitiativeText;
  speeds: SpeedText;
  senses: SensesText;
  defenses: DefenseText;
  conditions: ConditionsText & ConditionEntries;
  armorClass: ArmorClassText;
  proficiencies: ProficienciesText;
  skills: SkillsText;
  savingThrows: SavingThrowsText;
  abilities: AbilitiesText;
  summary: {
    actions: string;
    spells: string;
    inventory: string;
    features: string;
    background: string;
    notes: string;
  };
  actions: ActionsText;
  spells: CharacterSpellsText;
  inventory: CharacterInventoryText;
  background: CharacterBackgroundText;
  notes: CharacterNotesText;
}
