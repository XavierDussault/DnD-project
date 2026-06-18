import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { ActionTextEn } from "../../ActionTextEn";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { ClassFeatureTextEn } from "../../Character/CharacterFeatureTextEn";
import { SkillsTextEn } from "../../Character/SkillsTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { ArmorTextEn } from "../Equipment/ArmorTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";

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
    feats: ClassFeatureTextEn,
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
