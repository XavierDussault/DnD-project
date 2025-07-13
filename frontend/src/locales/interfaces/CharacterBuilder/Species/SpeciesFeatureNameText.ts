import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";

type SpeciesFeatureNameText = {
  [key in SpeciesFeatureName]: string;
};

export default SpeciesFeatureNameText;
