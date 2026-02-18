import { Ability } from '~dtos/enums/ability';
import { CLASSES } from '~dtos/constants/classes/character-class';
import { ClassName } from '~dtos/enums/class-name';
import { CharacterStatsService } from 'src/character/application/character-stats.service';
import { createCharacterFixture } from '../domain/character-fixture';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { FeatName } from '~dtos/enums/feat-name';
import { AbilityScores } from 'src/character/domain/character';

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
        equipment:[],
      };

      const result = service.calculateAbilityScores(choices, abilityScores);

      expect(result).toEqual(abilityScores);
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
        equipment:[],
      };

      const result = service.calculateAbilityScores(choices, abilityScores);

      expect(result).toEqual({
        Strength: { baseScore: 10, bonus: 2 },
        Dexterity: { baseScore: 10, bonus: 0 },
        Constitution: { baseScore: 10, bonus: 0 },
        Intelligence: { baseScore: 10, bonus: 0 },
        Wisdom: { baseScore: 10, bonus: 1 },
        Charisma: { baseScore: 10, bonus: 0 },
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
        equipment:[],
      };

      const result = service.calculateAbilityScores(choices, abilityScores);
      expect(result).toEqual(abilityScores);
    });
  });

  describe('calculateSpedd', () => {
    it('should use species base speed if no Fleet of Foot and no Mobile feat', () => {
      const character = createCharacterFixture({
        species: { name: SpeciesName.DROW, edition: 2014 },
      });

      const result = service.calculateSpeed(character);
      expect(result).toBe(30);
    });

    it('should use Fleet of Foot speed if present', () => {
      const character = createCharacterFixture({
        species: { name: SpeciesName.WOOD_ELF, edition: 2014 },
      });

      const result = service.calculateSpeed(character);
      expect(result).toBe(35);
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
          equipment:[],
        },
      });

      const result = service.calculateSpeed(character);
      expect(result).toBe(40);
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
          equipment:[],
        },
      });

      const result = service.calculateSpeed(character);
      expect(result).toBe(45);
    });
  });
});
