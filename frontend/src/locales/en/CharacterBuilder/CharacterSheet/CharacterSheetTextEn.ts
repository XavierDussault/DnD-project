import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { SpeciesNameTextEn } from "../Species/SpeciesNameTextEn";
import { AbilitiesTextEn } from "./AbilitiesTextEn";
import { ActionsTextEn } from "./ActionsTextEn";
import { ArmorClassTextEn } from "./ArmorClassTextEn";
import { CharacterBackgroundTextEn } from "./CharacterBackgroundTextEn";
import { CharacterFeaturesTextEn } from "./CharacterFeaturesTextEn";
import { CharacterInventoryTextEn } from "./CharacterInventoryTextEn";
import { CharacterNotesTextEn } from "./CharacterNotesTextEn";
import { CharacterSpellsTextEn } from "./CharacterSpellsTextEn";
import { ConditionEntriesEn } from "./ConditionEntriesEn";
import { ConditionsTextEn } from "./ConditionsTextEn";
import { DefenseTextEn } from "./DefenseTextEn";
import { HeroicInspirationTextEn } from "./HeroicInspirationTextEn";
import { HitPointsTextEn } from "./HitPointsTextEn";
import { InitiativeTextEn } from "./InitiativeTextEn";
import { ProficienciesTextEn } from "./ProficienciesTextEn";
import { ProficiencyBonusTextEn } from "./ProficiencyBonusTextEn";
import { RestTextEn } from "./RestTextEn";
import { SavingThrowsTextEn } from "./SavingThrowsTextEn";
import { SensesTextEn } from "./SensesTextEn";
import { SkillsTextEn } from "./SkillsTextEn";
import { SpeedTextEn } from "./SpeedTextEn";

export const CharacterSheetTextEn: CharacterSheetText = {
  baseInfos: {
    dead: HitPointsTextEn.dead,
    levelAbbreviation: "LVL",
    speciesNames: SpeciesNameTextEn,
    classNames: CharacterClassTextEn,
  },
  hitPoints: HitPointsTextEn,
  proficiencyBonus: ProficiencyBonusTextEn,
  heroicInspiration: HeroicInspirationTextEn,
  initiative: InitiativeTextEn,
  speeds: SpeedTextEn,
  senses: SensesTextEn,
  defenses: DefenseTextEn,
  conditions: { ...ConditionsTextEn, ...ConditionEntriesEn },
  armorClass: ArmorClassTextEn,
  proficiencies: ProficienciesTextEn,
  skills: SkillsTextEn,
  savingThrows: SavingThrowsTextEn,
  abilities: AbilitiesTextEn,
  summary: {
    actions: "Actions",
    spells: "Spells",
    inventory: "Inventory",
    features: "Features & Traits",
    background: "Background",
    notes: "Notes",
  },
  actions: ActionsTextEn,
  spells: CharacterSpellsTextEn,
  inventory: CharacterInventoryTextEn,
  featuresAndTraits: CharacterFeaturesTextEn,
  background: CharacterBackgroundTextEn,
  notes: CharacterNotesTextEn,
  rest: RestTextEn,
};
