import { Specie, SpeciesFeature } from "~dtos/constants/species/species";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { SpeciesName } from "~dtos/enums/species/species-name";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

export function mergeSpeciesFeatures(
  specie?: Specie,
  subSpecieName?: SpeciesName,
): SpeciesFeature[] {
  const subSpecie = specie?.subSpecies.find((ss) => ss.name === subSpecieName);

  if (subSpecieName === SpeciesName.HUMAN_VARIANT) {
    return specie
      ? mergeFeaturesOptions(
          specie.features.filter(
            (feat) => feat.name !== SpeciesFeatureName.ABILITY_SCORE_INCREASE,
          ),
        ).concat(subSpecie ? mergeFeaturesOptions(subSpecie.features) : [])
      : [];
  }

  return specie
    ? mergeFeaturesOptions(specie.features).concat(
        subSpecie ? mergeFeaturesOptions(subSpecie.features) : [],
      )
    : [];
}

function mergeFeaturesOptions(features: SpeciesFeature[]): SpeciesFeature[] {
  return features.map((feat) => ({
    ...feat,
    options: [
      feat.options ?? [],
      feat.abilityIncrease?.flatMap((inc) => inc.options ?? []) ?? [],
      feat.armor?.options ?? [],
      feat.language?.options ?? [],
      feat.skill?.options ?? [],
      feat.spells && "options" in feat.spells ? feat.spells : [],
      feat.tool?.options ?? [],
      feat.weapon?.options ?? [],
    ].flat(),
  }));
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
