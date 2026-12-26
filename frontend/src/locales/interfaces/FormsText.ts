import SourceCategory from "./SourceCategoryText";

export default interface FormsText {
  customSelectPlaceholder: string;
  sections: SourceCategory;
  placeholder: (value: string) => string;
  placeholdersValues: {
    skills: string;
    tools: string;
    weapons: string;
    abilityScores: string;
    fightingStyle: string;
    favoredTerrain: string;
    favoredEnemy: string;
    languages: string;
    humanoid: string;
    expertise: string;
    metamagic: string;
    spell: string;
    ritualSpells: string;
    defaultOption: string;
  };
  details: string;
}
