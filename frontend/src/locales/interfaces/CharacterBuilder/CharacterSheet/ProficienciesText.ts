import LanguageText from "../../Character/LanguageText";
import FormsText from "../../FormsText";
import ArmorCategoryText from "../Equipment/ArmorCategoryText";
import ArmorText from "../Equipment/ArmorText";
import ToolsText from "../Equipment/ToolsText";
import WeaponsText from "../Equipment/WeaponsText";

export default interface ProficienciesText {
  manage: string;
  proficienciesAndTraining: string;
  none: string;
  armor: string;
  weapons: string;
  tools: string;
  languages: string;
  armorTypes: ArmorText;
  armorCategories: ArmorCategoryText;
  weaponNames: WeaponsText;
  toolNames: ToolsText;
  languageNames: LanguageText;
  slideover: {
    sourcePlaceholder: string;
    enterName: string;
    removeProficiency: string;
    addNewProficiencies: string;
    selectOptions: FormsText;
    existing: string;
    custom: string;
    customTool: (suffix: number) => string;
    customLanguage: (suffix: number) => string;
  };
}
