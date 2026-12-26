import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { FeatTextEn } from "../../Character/FeatTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { SpeciesNameTextEn } from "../Species/SpeciesNameTextEn";

export const CharacterFeaturesTextEn: CharacterFeaturesText = {
  featuresAndTraits: "Features & Traits",
  all: "All",
  sections: {
    classFeatures: "Class Features",
    speciesFeatures: "Species Features",
    feats: "Feats",
  },
  noChoiceMade: "No choice selected",
  manageFeats: {
    manage: "Manage Feats",
    unavailable: "Unavailable Feats",
    prerequisites: "Prerequisites",
    prerequisitesNotMet: "Prerequisites not met",
    add: "Add",
    remove: "Remove",
    featNames: FeatTextEn,
    from: "From",
    classNames: CharacterClassTextEn,
    species: "Species",
    speciesNames: SpeciesNameTextEn,
    select: FormsTextEn,
  },
  features: (className) => `${className} Features`,
};
