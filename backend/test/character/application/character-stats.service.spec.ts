import { Ability } from '~dtos/enums/ability';
import { CLASSES } from '~dtos/constants/classes/character-class';
import { ClassName } from '~dtos/enums/class-name';
import { CharacterStatsService } from 'src/character/application/character-stats.service';

describe('CharacterStatsService', () => {
  let service: CharacterStatsService;

  beforeEach(() => {
    service = new CharacterStatsService();
  });

  describe('getHitDice', () => {
    it('should return correct hit dice strings for valid classes', () => {
      const classes = [
        { name: ClassName.BARBARIAN, level: 2, edition: 2014 },
        { name: ClassName.WIZARD, level: 3, edition: 2014 },
      ];

      const barbarian = CLASSES.find((c) => c.type === ClassName.BARBARIAN)!;
      const wizard = CLASSES.find((c) => c.type === ClassName.WIZARD)!;

      const result = service.getHitDice(classes);

      expect(result).toEqual([`2d${barbarian.hitDie}`, `3d${wizard.hitDie}`]);
    });

    it('should skip unknown classes (no matchingClass)', () => {
      const classes = [
        { name: 'UNKNOWN_CLASS' as ClassName, level: 4, edition: 2014 },
        { name: ClassName.ROGUE, level: 1, edition: 2014 },
      ];

      const rogue = CLASSES.find((c) => c.type === ClassName.ROGUE)!;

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
      const abilityScores = {
        Strength: 10,
        Dexterity: 10,
        Constitution: 10,
        Intelligence: 10,
        Wisdom: 10,
        Charisma: 10,
      };

      const choices = {
        background: [],
        classSelection: [],
        species: [],
      };

      const result = service.calculateAbilityScores(choices, abilityScores);

      expect(result).toEqual(abilityScores);
    });

    it('should add +1 for each matching abilityScore choice', () => {
      const abilityScores = {
        Strength: 10,
        Dexterity: 10,
        Constitution: 10,
        Intelligence: 10,
        Wisdom: 10,
        Charisma: 10,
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
      };

      const result = service.calculateAbilityScores(choices, abilityScores);

      expect(result).toEqual({
        Strength: 12,
        Dexterity: 10,
        Constitution: 10,
        Intelligence: 10,
        Wisdom: 11,
        Charisma: 10,
      });
    });

    it('should ignore non-abilityScores choices', () => {
      const abilityScores = {
        Strength: 8,
        Dexterity: 12,
        Constitution: 10,
        Intelligence: 14,
        Wisdom: 10,
        Charisma: 10,
      };

      const choices = {
        background: [
          { id: 'language.Elvish', value: 'Elvish', level: 1 },
          { id: 'tool.woodcarver', value: 'Woodcarver’s tools', level: 1 },
        ],
        classSelection: [],
        species: [],
      };

      const result = service.calculateAbilityScores(choices, abilityScores);
      expect(result).toEqual(abilityScores);
    });
  });
});
