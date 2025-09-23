import { Specie } from "~dtos/constants/species/species";
import { SpeciesName } from "~dtos/enums/species/species-name";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

export function mergeSpeciesDescriptions(
  lang: string,
  specie?: Specie | null,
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
