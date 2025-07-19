import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { CharacterFeatureTextFr } from "../../Character/CharacterFeatureTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { ActionTextFr } from "../../ActionTextFr";
import { ArmorTextFr } from "../../Character/ArmorTextFr";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { SkillsTextFr } from "../../Character/SkillsTextFr";
import { ToolsTextFr } from "../../Character/ToolsTextFr";
import { WeaponsTextFr } from "../../Character/WeaponsTextFr";

export const ClassModalTextFr: ClassModalText = {
  title: "Confirmer la classe",
  description: {
    hitDie: "Dé de vie",
    primaryAbility: "Aptitude principale",
    saves: "Sauvetages",
    abilities: AbilityTextFr,
  },
  features: {
    level: "Niveau",
    feats: CharacterFeatureTextFr,
    choices: "choix",
    select: FormsTextFr,
  },
  classNames: CharacterClassTextFr,
  proficiencies: {
    armor: ArmorTextFr,
    weapons: WeaponsTextFr,
    tools: ToolsTextFr,
    ability: AbilityTextFr,
    skills: SkillsTextFr,
  },
  buttons: {
    cancelButton: ActionTextFr.cancel,
    confirmButton: "Ajouter la classe",
  },
};
