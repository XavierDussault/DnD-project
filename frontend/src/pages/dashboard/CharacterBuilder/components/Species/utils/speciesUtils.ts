import { Specie, SpeciesFeature } from "~dtos/constants/species/species";
import { SpeciesName } from "~dtos/enums/species/species-name";

export function mapSpeciesFeatures(
  specie?: Specie,
  subSpecieName?: SpeciesName,
): SpeciesFeature[] {
  const subSpecie = specie?.subSpecies.find((ss) => ss.name === subSpecieName);
  return specie
    ? specie.features.concat(subSpecie ? subSpecie.features : [])
    : [];
}
