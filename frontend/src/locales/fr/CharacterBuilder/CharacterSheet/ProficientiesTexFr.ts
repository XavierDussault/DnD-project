import ProficienciesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ProficienciesText";
import { LanguageTextFr } from "../../Character/LanguageTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { ArmorTextFr } from "../Equipment/ArmorTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";

export const ProficienciesTextFr: ProficienciesText = {
  manage: "Gérer",
  proficienciesAndTraining: "Maîtrises et entraînements",
  none: "Aucune",
  armor: "Armure",
  weapons: "Armes",
  tools: "Outils",
  languages: "Langues",
  armorTypes: ArmorTextFr,
  armorCategories: ArmorCategoryTextFr,
  weaponNames: WeaponsTextFr,
  toolNames: ToolsTextFr,
  languageNames: LanguageTextFr,
  slideover: {
    sourcePlaceholder: "Notes de la source...",
    enterName: "Entrez un nom",
    removeProficiency: "Supprimer la maîtrise",
    addNewProficiencies: "Ajouter de nouvelles maîtrises",
    selectOptions: FormsTextFr,
    existing: "Existante",
    custom: "Personnalisée",
    customTool: (suffix) => `Outil personnalisé ${suffix}`,
    customLanguage: (suffix) => `Langue personnalisée ${suffix}`,
  },
};
