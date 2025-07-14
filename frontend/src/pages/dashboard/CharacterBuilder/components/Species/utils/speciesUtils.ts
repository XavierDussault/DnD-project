import { Specie, SpeciesFeature } from "~dtos/constants/species/species";
import { SpeciesName } from "~dtos/enums/species/species-name";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

export function mergeSpeciesFeatures(
  specie?: Specie,
  subSpecieName?: SpeciesName,
): SpeciesFeature[] {
  const subSpecie = specie?.subSpecies.find((ss) => ss.name === subSpecieName);
  console.log(specie, subSpecie);

  return specie
    ? specie.features.concat(subSpecie ? subSpecie.features : [])
    : [];
}

export function mergeSpeciesDescriptions(
  lang: string,
  specie?: Specie,
  subSpecieName?: SpeciesName,
): ExplanationSectionText[] {
  const parentDescription =
    lang === "en" ? specie?.descriptionEn : specie?.descriptionFr;

  const subSpecie = specie?.subSpecies.find((ss) => ss.name === subSpecieName);

  const subSpecieDescription =
    lang === "en" ? subSpecie?.descriptionEn : subSpecie?.descriptionFr;

  return [parentDescription, subSpecieDescription].filter(
    (desc) => desc !== undefined,
  );
}
