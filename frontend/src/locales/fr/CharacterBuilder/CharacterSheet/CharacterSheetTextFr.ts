import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { SpeciesNameTextFr } from "../Species/SpeciesNameTextFr";
import { AbilitiesTextFr } from "./AbilitiesTextFr";
import { ActionsTextFr } from "./ActionsTextFr";
import { ArmorClassTextFr } from "./ArmorClassTextFr";
import { CharacterBackgroundTextFr } from "./CharacterBackgroundTextFr";
import { CharacterFeaturesTextFr } from "./CharacterFeaturesTextFr";
import { CharacterInventoryTextFr } from "./CharacterInventoryTextFr";
import { CharacterNotesTextFr } from "./CharacterNotesTextFr";
import { CharacterSpellsTextFr } from "./CharacterSpellsTextFr";
import { ConditionEntriesFr } from "./ConditionEntriesFr";
import { ConditionsTextFr } from "./ConditionsTextFr";
import { DefenseTextFr } from "./DefenseTextFr";
import { HeroicInspirationTextFr } from "./HeroicInspirationTextFr";
import { HitPointsTextFr } from "./HitPointsTextFr";
import { InitiativeTextFr } from "./InitiativeTextFr";
import { ProficiencyBonusTextFr } from "./ProficiencyBonusTextFr";
import { ProficienciesTextFr } from "./ProficientiesTexFr";
import { RestTextFr } from "./RestTextFr";
import { SavingThrowsTextFr } from "./SavingThrowsTextFr";
import { SensesTextFr } from "./SensesTextFr";
import { SkillsTextFr } from "./SkillsTextFr";
import { SpeedTextFr } from "./SpeedTextFr";

export const CharacterSheetTextFr: CharacterSheetText = {
  baseInfos: {
    dead: HitPointsTextFr.dead,
    levelAbbreviation: "NIV",
    speciesNames: SpeciesNameTextFr,
    classNames: CharacterClassTextFr,
  },
  hitPoints: HitPointsTextFr,
  proficiencyBonus: ProficiencyBonusTextFr,
  heroicInspiration: HeroicInspirationTextFr,
  initiative: InitiativeTextFr,
  speeds: SpeedTextFr,
  senses: SensesTextFr,
  defenses: DefenseTextFr,
  conditions: { ...ConditionsTextFr, ...ConditionEntriesFr },
  armorClass: ArmorClassTextFr,
  proficiencies: ProficienciesTextFr,
  skills: SkillsTextFr,
  savingThrows: SavingThrowsTextFr,
  abilities: AbilitiesTextFr,
  summary: {
    actions: "Actions",
    spells: "Sorts",
    inventory: "Inventaire",
    features: "Aptitudes & traits",
    background: "Historique",
    notes: "Notes",
  },
  actions: ActionsTextFr,
  spells: CharacterSpellsTextFr,
  inventory: CharacterInventoryTextFr,
  featuresAndTraits: CharacterFeaturesTextFr,
  background: CharacterBackgroundTextFr,
  notes: CharacterNotesTextFr,
  rest: RestTextFr,
};
