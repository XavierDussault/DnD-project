import CharacterClassText from "../../Character/CharacterClassText";
import FeatText from "../../Character/FeatText";
import FormsText from "../../FormsText";
import SpeciesNameText from "../Species/SpeciesNameText";

export default interface CharacterFeaturesText {
  featuresAndTraits: string;
  all: string;
  sections: {
    classFeatures: string;
    speciesFeatures: string;
    feats: string;
  };
  features: (className: string) => string;
  noChoiceMade: string;
  manageFeats: {
    manage: string;
    unavailable: string;
    prerequisites: string;
    prerequisitesNotMet: string;
    add: string;
    remove: string;
    featNames: FeatText;
    from: string;
    classNames: CharacterClassText;
    species: string;
    speciesNames: SpeciesNameText;
    select: FormsText;
  };
}
