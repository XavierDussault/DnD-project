import FormsText from "../interfaces/FormsText";
import { SourceCategoryTextEn } from "./SourceCategoryTextEn";

export const FormsTextEn: FormsText = {
  customSelectPlaceholder: "Select {{name}}",
  sections: SourceCategoryTextEn,
  placeholder: (value: string) => `Choose ${value}`,
  placeholdersValues: {
    skills: "a Skill",
    tools: "a Tool",
    weapons: "a Weapon",
    abilityScores: "an Ability Score",
    fightingStyle: "a Fighting Style",
    favoredTerrain: "a Favored Terrain",
    favoredEnemy: "a Favored Enemy",
    languages: "a Language",
    humanoid: "a Humanoid Race",
    expertise: "an Expertise",
    metamagic: "a Metamagic Option",
    spell: "a Spell",
    ritualSpells: "a Ritual Spell",
    defaultOption: "an Option",
  },
  details: "See Details",
};
