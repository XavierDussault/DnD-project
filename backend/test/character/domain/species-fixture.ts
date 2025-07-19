import {
  Specie,
  SpecieCore,
  SpeciesFeature,
} from '~dtos/constants/species/species';
import { Size } from '~dtos/enums/size';
import { Source } from '~dtos/enums/source';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { SpeciesName } from '~dtos/enums/species/species-name';

export function createSpeciesCoreFixture(
  speciesCore: Partial<SpecieCore> = {},
): SpecieCore {
  return {
    name: SpeciesName.DWARF,
    features: [],
    source: Source.PLAYER_HANDBOOK,
    edition: 2014,
    image: '',
    descriptionEn: { paragraphs: [{ content: [] }] },
    descriptionFr: { paragraphs: [{ content: [] }] },
    ...speciesCore,
  };
}

export function createSpeciesFixture(species: Partial<Specie> = {}): Specie {
  return {
    subSpecies: [],
    size: Size.TINY,
    speed: 0,
    languages: undefined,
    name: SpeciesName.DWARF,
    features: [],
    source: Source.PLAYER_HANDBOOK,
    edition: 2014,
    image: '',
    descriptionEn: { paragraphs: [{ content: [] }] },
    descriptionFr: { paragraphs: [{ content: [] }] },
    ...species,
  };
}

export function createSpeciesFeatureFixture(
  speciesFeature: Partial<SpeciesFeature> = {},
): SpeciesFeature {
  return {
    name: SpeciesFeatureName.BREATH_WEAPON,
    descriptionEn: { paragraphs: [{ content: [] }] },
    descriptionFr: { paragraphs: [{ content: [] }] },
    ...speciesFeature,
  };
}
