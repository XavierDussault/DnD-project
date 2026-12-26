import FormsText from "../interfaces/FormsText";
import { SourceCategoryTextFr } from "./SourceCategoryTextFr";

export const FormsTextFr: FormsText = {
  customSelectPlaceholder: "Sélectionner {{name}}",
  sections: SourceCategoryTextFr,
  placeholder: (value: string) => `Choisir ${value}`,
  placeholdersValues: {
    skills: "une habileté",
    tools: "un outil",
    weapons: "une arme",
    abilityScores: "un score d'attribut",
    fightingStyle: "un style de combat",
    favoredTerrain: "un type de terrain",
    favoredEnemy: "un type d'ennemis favori",
    languages: "une langue",
    humanoid: "une race humanoïde",
    expertise: "une expertise",
    metamagic: "une option de métamagie",
    spell: "un sort",
    ritualSpells: "un rituel",
    defaultOption: "une option",
  },
  details: "Voir les détails",
};
