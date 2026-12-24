import { Ability } from '~dtos/enums/ability';
import { FeatName } from '~dtos/enums/feat-name';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { getAllFeatureOwners } from '~dtos/utils/actionsUtils';
import { createCharacterFixture } from '../domain/character-fixture';

describe('getAllFeatureOwners', () => {
  it('resolves a species feat choice to its source feature', () => {
    const character = createCharacterFixture({
      species: { name: SpeciesName.HUMAN_VARIANT, edition: 2014 },
    });
    character.choices.species = [
      {
        id: `feats.${SpeciesFeatureName.FEAT}.${SpeciesName.HUMAN_VARIANT}.0.0`,
        value: FeatName.TAVERN_BRAWLER,
        level: 1,
      },
      {
        id: `abilityScores.${SpeciesFeatureName.FEAT}.${SpeciesName.HUMAN_VARIANT}.1.0`,
        value: Ability.STRENGTH,
        level: 1,
      },
    ];

    const chosenFeat = getAllFeatureOwners(character).find(
      (owner) => owner.kind === 'speciesFeat',
    );

    expect(chosenFeat).toMatchObject({
      kind: 'speciesFeat',
      feat: { name: FeatName.TAVERN_BRAWLER },
      feature: { name: SpeciesFeatureName.FEAT },
    });
  });
});
