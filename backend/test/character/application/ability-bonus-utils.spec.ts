import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { Choices } from 'src/character/domain/character';
import { Ability } from '~dtos/enums/ability';
import { ClassName } from '~dtos/enums/class-name';
import { FeatName } from '~dtos/enums/feat-name';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { getAbilityBonuses } from '~dtos/utils/abilityBonusUtils';

describe('getAbilityBonuses', () => {
  const createChoices = (choices: Partial<Choices>): Choices => ({
    background: [],
    classSelection: [],
    species: [],
    abilityScores: [],
    equipment: [],
    ...choices,
  });

  it.each([
    { level: 19, strength: 2, constitution: 0 },
    { level: 20, strength: 6, constitution: 4 },
  ])(
    'should add the species and class bonuses of a level $level dragonborn barbarian',
    ({ level, strength, constitution }) => {
      const character = createCharacterFixture({
        species: { name: SpeciesName.DRAGONORN, edition: 2014 },
        classes: [{ name: ClassName.BARBARIAN, level, edition: 2014 }],
      });

      const bonuses = getAbilityBonuses(character);

      expect(bonuses.Strength).toBe(strength);
      expect(bonuses.Constitution).toBe(constitution);
    },
  );

  it('should combine the bonuses of a species and its subspecies', () => {
    const character = createCharacterFixture({
      species: { name: SpeciesName.HIGH_ELF, edition: 2014 },
    });

    const bonuses = getAbilityBonuses(character);

    expect(bonuses.Dexterity).toBe(2);
    expect(bonuses.Intelligence).toBe(1);
  });

  it('should add the chosen and additional feats', () => {
    const character = createCharacterFixture({
      species: undefined,
      additionalFeats: [FeatName.ACTOR],
      choices: createChoices({
        classSelection: [
          { id: 'feats.test.Feat.0.0', value: FeatName.DURABLE, level: 4 },
        ],
      }),
    });

    const bonuses = getAbilityBonuses(character);

    expect(bonuses.Charisma).toBe(1);
    expect(bonuses.Constitution).toBe(1);
  });

  it.each([
    { additionalFeats: [FeatName.RESILIENT], expected: 1 },
    { additionalFeats: [], expected: 0 },
  ])(
    'should count the Resilient ability only with the feat ($expected)',
    ({ additionalFeats, expected }) => {
      const character = createCharacterFixture({
        species: undefined,
        additionalFeats,
        choices: createChoices({
          species: [
            {
              id: 'Resilient.characterFeat.0.0',
              value: Ability.WISDOM,
              level: 0,
            },
          ],
        }),
      });

      expect(getAbilityBonuses(character).Wisdom).toBe(expected);
    },
  );
});
