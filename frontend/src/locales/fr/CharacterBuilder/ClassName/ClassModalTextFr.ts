import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { ActionTextFr } from "../../ActionTextFr";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { ClassFeatureTextFr } from "../../Character/CharacterFeatureTextFr";
import { SkillNameTextFr } from "../../Character/SkillNameTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { ArmorTextFr } from "../Equipment/ArmorTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";

export const ClassModalTextFr: ClassModalText = {
  title: "Confirmer la classe",
  description: {
    hitDie: "Dé de vie",
    primaryAbility: "Attribut principale",
    saves: "Sauvetages",
    abilities: AbilityTextFr,
  },
  features: {
    level: "Niveau",
    feats: ClassFeatureTextFr,
    choices: "choix",
    select: FormsTextFr,
  },
  classNames: CharacterClassTextFr,
  proficiencies: {
    armor: ArmorTextFr,
    weapons: WeaponsTextFr,
    tools: ToolsTextFr,
    ability: AbilityTextFr,
    skills: SkillNameTextFr,
  },
  buttons: {
    cancelButton: ActionTextFr.cancel,
    confirmButton: "Ajouter la classe",
  },
};
