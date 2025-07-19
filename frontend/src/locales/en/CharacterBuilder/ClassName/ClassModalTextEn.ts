import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { CharacterFeatureTextEn } from "../../Character/CharacterFeatureTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { ActionTextEn } from "../../ActionTextEn";
import { ArmorTextEn } from "../../Character/ArmorTextEn";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { SkillsTextEn } from "../../Character/SkillsTextEn";
import { ToolsTextEn } from "../../Character/ToolsTextEn";
import { WeaponsTextEn } from "../../Character/WeaponsTextEn";

export const ClassModalTextEn: ClassModalText = {
  title: "Confirm Add Class",
  description: {
    hitDie: "Hit Die",
    primaryAbility: "Primary Ability",
    saves: "Saves",
    abilities: AbilityTextEn,
  },
  features: {
    level: "Level",
    feats: CharacterFeatureTextEn,
    choices: "Choices",
    select: FormsTextEn,
  },
  classNames: CharacterClassTextEn,
  proficiencies: {
    armor: ArmorTextEn,
    weapons: WeaponsTextEn,
    tools: ToolsTextEn,
    ability: AbilityTextEn,
    skills: SkillsTextEn,
  },
  buttons: {
    cancelButton: ActionTextEn.cancel,
    confirmButton: "Add Class",
  },
};
