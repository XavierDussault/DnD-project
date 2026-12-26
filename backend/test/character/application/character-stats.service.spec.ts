import { CharacterStatsService } from 'src/character/application/character-stats.service';
import { AbilityScores } from 'src/character/domain/character';
import { CLASSES } from '~dtos/constants/classes/character-class';
import { getTotalAbilityScore } from '~dtos/constants/utils/abilities-utils';
import { Ability } from '~dtos/enums/ability';
import { ClassName } from '~dtos/enums/class-name';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { FeatName } from '~dtos/enums/feat-name';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { getClassesAndSubclasses } from '~dtos/utils/classNameUtils';
import { createCharacterFixture } from '../domain/character-fixture';

jest.mock('~dtos/utils/classNameUtils', () => ({
  ...jest.requireActual('~dtos/utils/classNameUtils'),
  getClassesAndSubclasses: jest.fn(),
}));

describe('CharacterStatsService', () => {
  let service: CharacterStatsService;
  const mockedGetClassesAndSubclasses = getClassesAndSubclasses as jest.Mock;

  beforeEach(() => {
    service = new CharacterStatsService();
    mockedGetClassesAndSubclasses.mockReturnValue({
      characterClasses: [],
      subClasses: [],
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getHitDice', () => {
    it('should return correct hit dice strings for valid classes', () => {
      const classes = [
        { name: ClassName.BARBARIAN, level: 2, edition: 2014 },
        { name: ClassName.WIZARD, level: 3, edition: 2014 },
      ];

      const barbarian = CLASSES.find((c) => c.type === ClassName.BARBARIAN);
      const wizard = CLASSES.find((c) => c.type === ClassName.WIZARD);

      const result = service.getHitDice(classes);

      expect(result).toEqual([`2d${barbarian.hitDie}`, `3d${wizard.hitDie}`]);
    });

    it('should skip unknown classes (no matchingClass)', () => {
      const classes = [
        { name: 'UNKNOWN_CLASS' as ClassName, level: 4, edition: 2014 },
        { name: ClassName.ROGUE, level: 1, edition: 2014 },
      ];

      const rogue = CLASSES.find((c) => c.type === ClassName.ROGUE);

      const result = service.getHitDice(classes);

      expect(result).toEqual([`1d${rogue.hitDie}`]);
    });

    it('should return an empty array if no classes', () => {
      const result = service.getHitDice([]);
      expect(result).toEqual([]);
    });
  });

  describe('calculateAbilityScores', () => {
    it('should return base ability scores when no matching choices', () => {
      const abilityScores: AbilityScores = {
        Strength: { baseScore: 10, bonus: 0 },
        Dexterity: { baseScore: 10, bonus: 0 },
        Constitution: { baseScore: 10, bonus: 0 },
        Intelligence: { baseScore: 10, bonus: 0 },
        Wisdom: { baseScore: 10, bonus: 0 },
        Charisma: { baseScore: 10, bonus: 0 },
      };

      const choices = {
        background: [],
        classSelection: [],
        species: [],
        abilityScores: [],
        equipment: [],
      };

      const result = service.calculateAbilityScores(
        createCharacterFixture({
          choices,
          abilityScores,
          classes: [],
          species: undefined,
        }),
      );

      expect(result).toMatchObject(abilityScores);
    });

    it('should add +1 to bonus for each matching abilityScore choice', () => {
      const abilityScores: AbilityScores = {
        Strength: { baseScore: 10, bonus: 0 },
        Dexterity: { baseScore: 10, bonus: 0 },
        Constitution: { baseScore: 10, bonus: 0 },
        Intelligence: { baseScore: 10, bonus: 0 },
        Wisdom: { baseScore: 10, bonus: 0 },
        Charisma: { baseScore: 10, bonus: 0 },
      };

      const choices = {
        background: [],
        classSelection: [
          { id: 'abilityScores.Strength', value: Ability.STRENGTH, level: 1 },
          { id: 'abilityScores.Strength', value: Ability.STRENGTH, level: 2 },
        ],
        species: [
          { id: 'abilityScores.Wisdom', value: Ability.WISDOM, level: 1 },
        ],
        abilityScores: [],
        equipment: [],
      };

      const result = service.calculateAbilityScores(
        createCharacterFixture({
          choices,
          abilityScores,
          classes: [],
          species: undefined,
        }),
      );

      expect(result).toEqual({
        Strength: { baseScore: 10, bonus: 2, maxScore: 20 },
        Dexterity: { baseScore: 10, bonus: 0, maxScore: 20 },
        Constitution: { baseScore: 10, bonus: 0, maxScore: 20 },
        Intelligence: { baseScore: 10, bonus: 0, maxScore: 20 },
        Wisdom: { baseScore: 10, bonus: 1, maxScore: 20 },
        Charisma: { baseScore: 10, bonus: 0, maxScore: 20 },
      });
    });

    it('should ignore non-abilityScores choices', () => {
      const abilityScores: AbilityScores = {
        Strength: { baseScore: 8, bonus: 0 },
        Dexterity: { baseScore: 12, bonus: 0 },
        Constitution: { baseScore: 10, bonus: 0 },
        Intelligence: { baseScore: 14, bonus: 0 },
        Wisdom: { baseScore: 10, bonus: 0 },
        Charisma: { baseScore: 10, bonus: 0 },
      };

      const choices = {
        background: [
          { id: 'language.Elvish', value: 'Elvish', level: 1 },
          { id: 'tool.woodcarver', value: 'Woodcarver’s tools', level: 1 },
        ],
        classSelection: [],
        species: [],
        abilityScores: [],
        equipment: [],
      };

      const result = service.calculateAbilityScores(
        createCharacterFixture({
          choices,
          abilityScores,
          classes: [],
          species: undefined,
        }),
      );
      expect(result).toMatchObject(abilityScores);
    });

    it.each([
      { level: 20, expected: 24 },
      { level: 19, expected: 20 },
    ])(
      'should cap the strength to $expected at barbarian level $level',
      ({ level, expected }) => {
        mockedGetClassesAndSubclasses.mockImplementation(
          jest.requireActual('~dtos/utils/classNameUtils')
            .getClassesAndSubclasses,
        );
        const { abilityScores, choices } = createCharacterFixture();
        const character = createCharacterFixture({
          classes: [{ name: ClassName.BARBARIAN, level, edition: 2014 }],
          species: { name: SpeciesName.DRAGONORN, edition: 2014 },
          abilityScores: {
            ...abilityScores,
            Strength: { baseScore: 18, bonus: 0 },
          },
          choices: {
            ...choices,
            classSelection: [
              {
                id: 'abilityScores.Strength',
                value: Ability.STRENGTH,
                level: 4,
              },
              {
                id: 'abilityScores.Strength',
                value: Ability.STRENGTH,
                level: 4,
              },
            ],
          },
        });

        const result = service.calculateAbilityScores(character);

        expect(getTotalAbilityScore(Ability.STRENGTH, [], result)).toBe(
          expected,
        );
      },
    );
  });

  describe('calculateAbilityScores with a wrong stored bonus', () => {
    it('should replace the stored bonus with the one of the current sources', () => {
      const { abilityScores } = createCharacterFixture();
      const character = createCharacterFixture({
        species: { name: SpeciesName.DRAGONORN, edition: 2014 },
        abilityScores: {
          ...abilityScores,
          Strength: { baseScore: 15, bonus: -2 },
          Constitution: { baseScore: 14, bonus: -8 },
        },
      });

      const result = service.calculateAbilityScores(character);

      expect(result.Strength).toEqual({
        baseScore: 15,
        bonus: 2,
        maxScore: 20,
      });
      expect(result.Constitution).toEqual({
        baseScore: 14,
        bonus: 0,
        maxScore: 20,
      });
    });
  });

  describe('calculateSpedd', () => {
    it('should use species base speed if no Fleet of Foot and no Mobile feat', () => {
      const character = createCharacterFixture({
        species: { name: SpeciesName.DROW, edition: 2014 },
      });

      const result = service.calculateSpeed(character);
      expect(result).toEqual({
        Burrowing: 0,
        Climbing: 0,
        Flying: 0,
        Swimming: 0,
        Walking: 30,
      });
    });

    it('should use Fleet of Foot speed if present', () => {
      const character = createCharacterFixture({
        species: { name: SpeciesName.WOOD_ELF, edition: 2014 },
      });

      const result = service.calculateSpeed(character);
      expect(result).toEqual({
        Burrowing: 0,
        Climbing: 0,
        Flying: 0,
        Swimming: 0,
        Walking: 35,
      });
    });

    it('should add +10 if Mobile feat is selected', () => {
      const character = createCharacterFixture({
        species: { name: SpeciesName.HUMAN, edition: 2014 },
        choices: {
          classSelection: [],
          species: [
            { id: `feats.Human.Feat.0.0`, value: FeatName.MOBILE, level: 0 },
          ],
          background: [],
          abilityScores: [],
          equipment: [],
        },
      });

      const result = service.calculateSpeed(character);
      expect(result).toEqual({
        Burrowing: 10,
        Climbing: 10,
        Flying: 10,
        Swimming: 10,
        Walking: 40,
      });
    });

    it('should combine Fleet of Foot and Mobile feat', () => {
      const character = createCharacterFixture({
        species: { name: SpeciesName.WOOD_ELF, edition: 2014 },
        choices: {
          classSelection: [
            { id: `feats.Wood Elf.Feat.0.0`, value: FeatName.MOBILE, level: 0 },
          ],
          species: [],
          background: [],
          abilityScores: [],
          equipment: [],
        },
      });

      const result = service.calculateSpeed(character);
      expect(result).toEqual({
        Burrowing: 10,
        Climbing: 10,
        Flying: 10,
        Swimming: 10,
        Walking: 45,
      });
    });
  });

  describe('getClassConditionModifiers', () => {
    it('should include a condition immunity when the level requirement is met', () => {
      mockedGetClassesAndSubclasses.mockReturnValue({
        characterClasses: [
          {
            characterClass: {
              conditionImmunity: [{ level: 5, types: [Condition.CHARMED] }],
            },
            level: 5,
          },
        ],
        subClasses: [],
      });

      const character = createCharacterFixture();

      const result = service.getClassConditionModifiers(character);

      expect(result).toEqual([Condition.CHARMED]);
    });

    it('should exclude a condition immunity when the level requirement is not met', () => {
      mockedGetClassesAndSubclasses.mockReturnValue({
        characterClasses: [
          {
            characterClass: {
              conditionImmunity: [{ level: 10, types: [Condition.POISONED] }],
            },
            level: 5,
          },
        ],
        subClasses: [],
      });

      const character = createCharacterFixture();

      const result = service.getClassConditionModifiers(character);

      expect(result).toEqual([]);
    });

    it('should merge and deduplicate conditions coming from classes and subclasses', () => {
      mockedGetClassesAndSubclasses.mockReturnValue({
        characterClasses: [
          {
            characterClass: {
              conditionImmunity: [
                { level: 1, types: [Condition.CHARMED, Condition.FRIGHTENED] },
              ],
            },
            level: 1,
          },
        ],
        subClasses: [
          {
            characterClass: {
              conditionImmunity: [{ level: 3, types: [Condition.FRIGHTENED] }],
            },
            level: 3,
          },
        ],
      });

      const character = createCharacterFixture();

      const result = service.getClassConditionModifiers(character);

      expect(result).toHaveLength(2);
      expect(result).toEqual(
        expect.arrayContaining([Condition.CHARMED, Condition.FRIGHTENED]),
      );
    });

    it('should return an empty array when there are no character classes', () => {
      const character = createCharacterFixture();

      const result = service.getClassConditionModifiers(character);

      expect(result).toEqual([]);
    });

    it('should ignore entries where characterClass is undefined', () => {
      mockedGetClassesAndSubclasses.mockReturnValue({
        characterClasses: [{ characterClass: undefined, level: 5 }],
        subClasses: [],
      });

      const character = createCharacterFixture();

      const result = service.getClassConditionModifiers(character);

      expect(result).toEqual([]);
    });
  });

  describe('getClassDamageTypeModifiers', () => {
    it('should include a damage resistance when the level requirement is met', () => {
      mockedGetClassesAndSubclasses.mockReturnValue({
        characterClasses: [
          {
            characterClass: {
              damageResistance: [
                { level: 1, types: [{ type: DamageType.FIRE }] },
              ],
            },
            level: 1,
          },
        ],
        subClasses: [],
      });

      const character = createCharacterFixture();

      const result = service.getClassDamageTypeModifiers(
        character,
        'damageResistance',
      );

      expect(result).toEqual([DamageType.FIRE]);
    });

    it('should exclude a damage immunity when the level requirement is not met', () => {
      mockedGetClassesAndSubclasses.mockReturnValue({
        characterClasses: [
          {
            characterClass: {
              damageImmunity: [
                { level: 14, types: [{ type: DamageType.POISON }] },
              ],
            },
            level: 10,
          },
        ],
        subClasses: [],
      });

      const character = createCharacterFixture();

      const result = service.getClassDamageTypeModifiers(
        character,
        'damageImmunity',
      );

      expect(result).toEqual([]);
    });

    it('should merge and deduplicate damage types coming from classes and subclasses', () => {
      mockedGetClassesAndSubclasses.mockReturnValue({
        characterClasses: [
          {
            characterClass: {
              damageResistance: [
                {
                  level: 1,
                  types: [{ type: DamageType.FIRE }, { type: DamageType.COLD }],
                },
              ],
            },
            level: 1,
          },
        ],
        subClasses: [
          {
            characterClass: {
              damageResistance: [
                { level: 3, types: [{ type: DamageType.COLD }] },
              ],
            },
            level: 3,
          },
        ],
      });

      const character = createCharacterFixture();

      const result = service.getClassDamageTypeModifiers(
        character,
        'damageResistance',
      );

      expect(result).toHaveLength(2);
      expect(result).toEqual(
        expect.arrayContaining([DamageType.FIRE, DamageType.COLD]),
      );
    });

    it('should return an empty array when there are no character classes', () => {
      const character = createCharacterFixture();

      const result = service.getClassDamageTypeModifiers(
        character,
        'damageResistance',
      );

      expect(result).toEqual([]);
    });
  });
});
