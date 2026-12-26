import ProficienciesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ProficienciesText";
import { LanguageTextEn } from "../../Character/LanguageTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { ArmorTextEn } from "../Equipment/ArmorTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";

export const ProficienciesTextEn: ProficienciesText = {
  manage: "Manage",
  proficienciesAndTraining: "Proficiencies & Training",
  none: "None",
  armor: "Armor",
  weapons: "Weapons",
  tools: "Tools",
  languages: "Languages",
  armorTypes: ArmorTextEn,
  armorCategories: ArmorCategoryTextEn,
  weaponNames: WeaponsTextEn,
  toolNames: ToolsTextEn,
  languageNames: LanguageTextEn,
  slideover: {
    sourcePlaceholder: "Enter Source Notes...",
    enterName: "Enter Name",
    removeProficiency: "Remove Proficiency",
    addNewProficiencies: "Add New Proficiencies",
    selectOptions: FormsTextEn,
    existing: "Existing",
    custom: "Custom",
    customTool: (suffix: number) => `Custom Tool ${suffix}`,
    customLanguage: (suffix: number) => `Custom Language ${suffix}`,
  },
};
