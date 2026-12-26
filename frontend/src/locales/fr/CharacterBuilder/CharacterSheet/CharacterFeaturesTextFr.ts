import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { FeatTextFr } from "../../Character/FeatTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { SpeciesNameTextFr } from "../Species/SpeciesNameTextFr";

export const CharacterFeaturesTextFr: CharacterFeaturesText = {
  featuresAndTraits: "Aptitudes et traits",
  all: "Tout",
  sections: {
    classFeatures: "Aptitudes de classe",
    speciesFeatures: "Aptitudes d’espèce",
    feats: "Dons",
  },
  noChoiceMade: "Aucun choix sélectionné",
  manageFeats: {
    manage: "Gérer les dons",
    unavailable: "Dons indisponibles",
    prerequisites: "Prérequis",
    prerequisitesNotMet: "Prérequis non remplis",
    add: "Ajouter",
    remove: "Retirer",
    featNames: FeatTextFr,
    from: "Choisi par",
    classNames: CharacterClassTextFr,
    species: "Espèce",
    speciesNames: SpeciesNameTextFr,
    select: FormsTextFr,
  },
  features: (className: string) => {
    const vowels = ["a", "e", "i", "o", "u"];
    return vowels.includes(className.charAt(0))
      ? `Aptitude d'${className}`
      : `Aptitude de ${className}`;
  },
};
