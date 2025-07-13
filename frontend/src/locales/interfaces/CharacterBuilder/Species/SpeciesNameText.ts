import { SpeciesName } from "~dtos/enums/species/species-name";

type SpeciesNameText = {
  [key in SpeciesName]: string;
};

export default SpeciesNameText;
