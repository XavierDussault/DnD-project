import { SpeciesName } from "~dtos/enums/species/species-name";

export interface ChangeSpeciesRequest {
  speciesName: SpeciesName;
  edition?: number;
}
