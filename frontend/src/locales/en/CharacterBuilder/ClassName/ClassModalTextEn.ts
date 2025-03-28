import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { CharacterFeatureTextEn } from "../../Character/CharacterFeatureTextEn";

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
    placeholder: (value: string) => `Choose ${value}`,
    placeholdersValues: {
      skills: "a Skill",
      tools: "a Tool",
      abilityScores: "an Ability Score",
      fightingStyle: "a Fighting Style",
      favoredTerrain: "a Favored Terrain",
      favoredEnemy: "a Favored Enemy",
      languages: "a Language",
      humanoid: "a Humanoid Race",
      expertise: "an Expertise",
      metamagic: "a Metamagic Option",
      spell: "a Spell",
      defaultOption: "an Option",
    },
    spellDetails: "Spell Details",
  },
  buttons: {
    cancelButton: "Cancel",
    confirmButton: "Add Class",
  },
};
