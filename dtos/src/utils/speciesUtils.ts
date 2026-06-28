import { FEATS_2014 } from "~dtos/constants/feats-2014";
import { SPECIES } from "~dtos/constants/species/species";
import { CharacterSpecie } from "~dtos/dto/character-dto";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { Specie, SpeciesFeature } from "~dtos/types/species.type";

export function findReferenceSpecie(species?: CharacterSpecie) {
  const parent = findParentSpecie(species);

  if (!parent || !species) {
    return undefined;
  }

  return (
    parent.subSpecies.find(
      (subSpecie) =>
        subSpecie.name === species.name &&
        subSpecie.edition === species.edition,
    ) ?? parent
  );
}

export function findParentSpecie(species?: CharacterSpecie) {
  if (!species) {
    return undefined;
  }
  return SPECIES.find((specie) =>
    specie.subSpecies.length > 0
      ? specie.subSpecies.some(
          (subSpecie) =>
            subSpecie.name === species.name &&
            subSpecie.edition === species.edition,
        )
      : specie.name === species.name && specie.edition === species.edition,
  );
}

export function findGlobalSpecies(species?: CharacterSpecie) {
  if (!species) {
    return {
      referenceSpecies: null,
      parentSpecies: null,
    };
  }

  return {
    referenceSpecies: findReferenceSpecie(species),
    parentSpecies: findParentSpecie(species),
  };
}

export function mergeSpeciesFeatures(
  specie?: Specie | null,
  subSpecieName?: SpeciesName,
): SpeciesFeature[] {
  const subSpecie = specie?.subSpecies.find((ss) => ss.name === subSpecieName);
  const subSpeciesFeatures = subSpecie
    ? mergeFeaturesOptions(subSpecie.features)
    : [];
  if (subSpecieName === SpeciesName.HUMAN_VARIANT) {
    return specie
      ? mergeFeaturesOptions(
          specie.features.filter(
            (feat) => feat.name !== SpeciesFeatureName.ABILITY_SCORE_INCREASE,
          ),
        ).concat(subSpeciesFeatures)
      : [];
  }

  return specie
    ? mergeFeaturesOptions(specie.features).concat(subSpeciesFeatures)
    : [];
}

function mergeFeaturesOptions(features: SpeciesFeature[]): SpeciesFeature[] {
  return features.map((feat) => ({
    ...feat,
    options: [
      feat.options ?? [],
      feat.abilityIncrease?.flatMap((inc) => inc.options ?? []) ?? [],
      feat.armor?.options ?? [],
      feat.languages?.options ?? [],
      feat.skills?.options ?? [],
      feat.spells && "options" in feat.spells ? feat.spells : [],
      feat.tools?.options ?? [],
      feat.weapons?.options ?? [],
    ].flat(),
  }));
}

export function getReferenceFeat(featName?: string) {
  return FEATS_2014.find((feat) => feat.name === featName);
}
