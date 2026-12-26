import { CharacterAssembler } from 'src/character/application/assemblers/character.assembler';
import { CharacterStatsService } from 'src/character/application/character-stats.service';
import { AbilityScores, Character } from 'src/character/domain/character';
import { Ability } from '~dtos/enums/ability';
import { createCharacterFixture } from '../../domain/character-fixture';
import { ClassName } from '~dtos/enums/class-name';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { Size } from '~dtos/enums/size';

describe('CharacterAssembler', () => {
  let assembler: CharacterAssembler;
  let characterStatsService: jest.Mocked<CharacterStatsService>;
  let fakeAbilities: AbilityScores;
  beforeEach(() => {
    characterStatsService = {
      getHitDice: jest.fn(),
      getProficiencies: jest.fn(),
      calculateAbilityScores: jest.fn(),
      calculateSpeed: jest.fn(),
      getClassConditionModifiers: jest.fn(),
      getClassDamageTypeModifiers: jest.fn(),
    } as unknown as jest.Mocked<CharacterStatsService>;

    assembler = new CharacterAssembler(characterStatsService);
    fakeAbilities = {
      [Ability.STRENGTH]: { baseScore: 10, bonus: 0 },
      [Ability.DEXTERITY]: { baseScore: 11, bonus: 0 },
      [Ability.CONSTITUTION]: { baseScore: 12, bonus: 0 },
      [Ability.INTELLIGENCE]: { baseScore: 13, bonus: 0 },
      [Ability.WISDOM]: { baseScore: 14, bonus: 0 },
      [Ability.CHARISMA]: { baseScore: 15, bonus: 0 },
    };
  });

  describe('toDto', () => {
    it('should convert character to DTO with stats service data', () => {
      const character = createCharacterFixture({
        id: 'character-id',
        name: 'Hero',
        xp: 100,
        maxLevel: 3,
        proficiencyBonus: 2,
        classes: [{ name: ClassName.WIZARD, level: 2, edition: 2014 }],
        species: { name: SpeciesName.FOREST_GNOME, edition: 2014 },
        speed: 30,
        size: Size.SMALL,
        appearance: 'Silver hair and bright green eyes',
      });

      const fakeHitDice = ['2d6'];

      characterStatsService.getHitDice.mockReturnValue(fakeHitDice);
      characterStatsService.calculateAbilityScores.mockReturnValue(
        fakeAbilities,
      );
      characterStatsService.calculateSpeed.mockReturnValue(30);

      const dto = assembler.toDto(character);

      expect(dto.id).toEqual('character-id');
      expect(dto.name).toEqual('Hero');
      expect(dto.xp).toEqual(100);
      expect(dto.maxLevel).toEqual(3);
      expect(dto.proficiencyBonus).toEqual(2);
      expect(dto.hitDice).toEqual(fakeHitDice);
      expect(dto.abilityScores).toEqual(fakeAbilities);
      expect(dto.species).toEqual({ edition: 2014, name: 'Forest Gnome' });
      expect(dto.speed).toEqual(30);
      expect(dto.size).toEqual(Size.SMALL);
      expect(dto.appearance).toEqual('Silver hair and bright green eyes');

      expect(characterStatsService.getHitDice).toHaveBeenCalledWith(
        character.classes,
      );
      expect(characterStatsService.calculateAbilityScores).toHaveBeenCalledWith(
        character.choices,
        character.abilityScores,
      );
    });
  });

  describe('toDtos', () => {
    it('should map characters to DTOs', () => {
      const characters: Character[] = [
        createCharacterFixture({ id: 'char1' }),
        createCharacterFixture({ id: 'char2' }),
      ];

      characterStatsService.getHitDice.mockReturnValue([]);
      characterStatsService.calculateAbilityScores.mockReturnValue(
        fakeAbilities,
      );
      characterStatsService.calculateSpeed.mockReturnValue(30);

      const result = assembler.toDtos(characters);

      expect(result).toHaveLength(2);
      expect(result[0].id).toEqual('char1');
      expect(result[1].id).toEqual('char2');
    });
  });
});
