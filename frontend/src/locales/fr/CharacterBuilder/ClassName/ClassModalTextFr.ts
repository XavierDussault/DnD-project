import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { CharacterFeatureTextFr } from "../../Character/CharacterFeatureTextFr";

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
    placeholder: (value: string) => `Choisir ${value}`,
    placeholdersValues: {
      skills: "une habileté",
      tools: "un outil",
      abilityScores: "un score d'aptitude",
      fightingStyle: "un style de combat",
      favoredTerrain: "un type de terrain",
      expertise: "une expertise",
    },
  },
  buttons: {
    cancelButton: "Annuler",
    confirmButton: "Ajouter la classe",
  },
};
