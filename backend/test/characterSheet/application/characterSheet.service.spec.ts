import { Test } from '@nestjs/testing';
import { AddDefenseRequest } from 'src/characterSheet/api/requests/add-defense-request';
import { AddProficiencyRequest } from 'src/characterSheet/api/requests/add-proficiency-request';
import { UpdateCharacterSheetRequest } from 'src/characterSheet/api/requests/update-characterSheet-request';
import { CharacterSheetAssembler } from 'src/characterSheet/application/assemblers/characterSheet.assembler';
import { CharacterSheetService } from 'src/characterSheet/application/characterSheet.service';
import { CharacterSheetRepository } from 'src/characterSheet/domain/characterSheet.repository';
import { Ability } from '~dtos/enums/ability';
import { DamageType } from '~dtos/enums/damage-type';
import { DefenseCategory } from '~dtos/enums/defense-category';
import { DefenseType } from '~dtos/enums/defense-type';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';

describe('CharacterSheetService', () => {
  let service: CharacterSheetService;

  const characterSheetRepository = {
    save: jest.fn(),
    findById: jest.fn(),
  };

  const assembler = {
    toDto: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    assembler.toDto.mockImplementation((characterSheet) => characterSheet);

    const moduleSetup = Test.createTestingModule({
      providers: [
        CharacterSheetService,
        {
          provide: CharacterSheetAssembler,
          useValue: assembler,
        },
        {
          provide: CharacterSheetRepository,
          useValue: characterSheetRepository,
        },
      ],
    });

    const module = await moduleSetup.compile();

    service = module.get<CharacterSheetService>(CharacterSheetService);
  });

  describe('createCharacterSheet', () => {
    it('should create a character sheet with default values', () => {
      const characterId = 'character-1';

      const result = service.createCharacterSheet(characterId);

      expect(result).toBeDefined();
      expect(result.characterId).toBe(characterId);

      expect(result.heroicInspiration).toBe(false);

      expect(result.hitPoints).toEqual({
        currentHP: null,
        temporaryHP: 0,
        maxHpModifier: null,
        deathSaves: {
          success: 0,
          failure: 0,
        },
      });

      expect(result.initiative).toEqual({
        modifier: null,
        abilityModifier: null,
        notes: null,
      });
    });

    it('should generate a unique id', () => {
      const first = service.createCharacterSheet('character-1');
      const second = service.createCharacterSheet('character-2');

      expect(first.id).toBeDefined();
      expect(second.id).toBeDefined();
      expect(first.id).not.toBe(second.id);
    });

    it('should initialize all speed types', () => {
      const result = service.createCharacterSheet('character-1');

      expect(result.speeds).toEqual({
        [SpeedType.WALKING]: {
          speed: null,
          notes: null,
        },
        [SpeedType.BURROWING]: {
          speed: null,
          notes: null,
        },
        [SpeedType.CLIMBING]: {
          speed: null,
          notes: null,
        },
        [SpeedType.FLYING]: {
          speed: null,
          notes: null,
        },
        [SpeedType.SWIMMING]: {
          speed: null,
          notes: null,
        },
        display: SpeedType.WALKING,
      });
    });

    it('should initialize all ability saving throws', () => {
      const result = service.createCharacterSheet('character-1');

      expect(result.savingThrows).toEqual({
        [Ability.STRENGTH]: {
          additionalBonus: { score: null, notes: null },
          magicBonus: { score: null, notes: null },
          overrideScore: { score: null, notes: null },
          proficiencyLevel: {
            level: null,
            notes: null,
          },
        },
        [Ability.DEXTERITY]: {
          additionalBonus: { score: null, notes: null },
          magicBonus: { score: null, notes: null },
          overrideScore: { score: null, notes: null },
          proficiencyLevel: {
            level: null,
            notes: null,
          },
        },
        [Ability.CONSTITUTION]: {
          additionalBonus: { score: null, notes: null },
          magicBonus: { score: null, notes: null },
          overrideScore: { score: null, notes: null },
          proficiencyLevel: {
            level: null,
            notes: null,
          },
        },
        [Ability.INTELLIGENCE]: {
          additionalBonus: { score: null, notes: null },
          magicBonus: { score: null, notes: null },
          overrideScore: { score: null, notes: null },
          proficiencyLevel: {
            level: null,
            notes: null,
          },
        },
        [Ability.WISDOM]: {
          additionalBonus: { score: null, notes: null },
          magicBonus: { score: null, notes: null },
          overrideScore: { score: null, notes: null },
          proficiencyLevel: {
            level: null,
            notes: null,
          },
        },
        [Ability.CHARISMA]: {
          additionalBonus: { score: null, notes: null },
          magicBonus: { score: null, notes: null },
          overrideScore: { score: null, notes: null },
          proficiencyLevel: {
            level: null,
            notes: null,
          },
        },
      });
    });

    it('should initialize all skills', () => {
      const result = service.createCharacterSheet('character-1');

      expect(Object.keys(result.skills)).toHaveLength(
        Object.values(SkillName).length,
      );

      for (const skill of Object.values(SkillName)) {
        expect(result.skills[skill]).toEqual({
          additionalBonus: {
            score: null,
            notes: null,
          },
          magicBonus: {
            score: null,
            notes: null,
          },
          overrideScore: {
            score: null,
            notes: null,
          },
          proficiencyLevel: {
            level: null,
            notes: null,
          },
          statOverride: {
            ability: null,
            notes: null,
          },
        });
      }
    });

    it('should initialize empty proficiencies and defenses', () => {
      const result = service.createCharacterSheet('character-1');

      expect(result.proficiencies).toEqual({
        armor: [],
        weapons: [],
        tools: [],
        languages: [],
      });

      expect(result.defenses).toEqual({
        [DefenseType.RESISTANCE]: [],
        [DefenseType.IMMUNITY]: [],
        [DefenseType.VULNERABILITY]: [],
      });
    });

    it('should save the newly created character sheet', () => {
      const result = service.createCharacterSheet('character-1');

      expect(characterSheetRepository.save).toHaveBeenCalledWith(result);
    });

    it('should return the assembled character sheet', () => {
      const result = service.createCharacterSheet('character-1');

      expect(assembler.toDto).toHaveBeenCalledWith(result);
    });
  });

  describe('findCharacterSheetById', () => {
    it('should return the character sheet DTO', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      jest.clearAllMocks();

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      assembler.toDto.mockReturnValue(characterSheet);

      const result = await service.findCharacterSheetById('sheet-1');

      expect(characterSheetRepository.findById).toHaveBeenCalledWith('sheet-1');

      expect(assembler.toDto).toHaveBeenCalledWith(characterSheet);
      expect(result).toBe(characterSheet);
    });
  });

  describe('updateCharacterSheet', () => {
    it('should update top-level properties', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const request = {
        heroicInspiration: true,
      } as UpdateCharacterSheetRequest;

      await service.updateCharacterSheet('sheet-1', request);

      expect(characterSheet.heroicInspiration).toBe(true);

      expect(characterSheetRepository.save).toHaveBeenCalledWith(
        characterSheet,
      );

      expect(assembler.toDto).toHaveBeenCalledWith(characterSheet);
    });

    it('should deep merge nested properties', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheet.hitPoints.currentHP = 10;
      characterSheet.hitPoints.temporaryHP = 5;

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const request = {
        hitPoints: {
          currentHP: 20,
        },
      } as UpdateCharacterSheetRequest;

      await service.updateCharacterSheet('sheet-1', request);

      expect(characterSheet.hitPoints).toEqual({
        currentHP: 20,
        temporaryHP: 5,
        maxHpModifier: null,
        deathSaves: {
          success: 0,
          failure: 0,
        },
      });
    });

    it('should preserve properties that are not included in the update', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheet.hitPoints.currentHP = 10;
      characterSheet.hitPoints.temporaryHP = 5;

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const request = {
        hitPoints: {
          currentHP: 20,
        },
      } as UpdateCharacterSheetRequest;

      await service.updateCharacterSheet('sheet-1', request);

      expect(characterSheet.hitPoints.temporaryHP).toBe(5);
      expect(characterSheet.hitPoints.deathSaves).toEqual({
        success: 0,
        failure: 0,
      });
    });

    it('should ignore undefined values', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheet.heroicInspiration = true;

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const request = {
        heroicInspiration: undefined,
      } as UpdateCharacterSheetRequest;

      await service.updateCharacterSheet('sheet-1', request);

      expect(characterSheet.heroicInspiration).toBe(true);
    });

    it('should replace arrays instead of merging them', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheet.proficiencies.languages = [
        { name: 'Common' },
        { name: 'Elvish' },
      ];

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const request = {
        proficiencies: {
          languages: [{ name: 'Dwarvish' }],
        },
      } as UpdateCharacterSheetRequest;

      await service.updateCharacterSheet('sheet-1', request);

      expect(characterSheet.proficiencies.languages).toEqual([
        { name: 'Dwarvish' },
      ]);
    });
  });

  describe('addProficiency', () => {
    it('should add a proficiency to the requested section', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const proficiency: AddProficiencyRequest = {
        name: 'Common',
      };

      await service.addProficiency('sheet-1', 'languages', proficiency);

      expect(characterSheet.proficiencies.languages).toEqual([proficiency]);

      expect(characterSheetRepository.save).toHaveBeenCalledWith(
        characterSheet,
      );

      expect(assembler.toDto).toHaveBeenCalledWith(characterSheet);
    });

    it('should preserve existing proficiencies', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheet.proficiencies.languages = [{ name: 'Common' }];

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const proficiency: AddProficiencyRequest = {
        name: 'Elvish',
      };

      await service.addProficiency('sheet-1', 'languages', proficiency);

      expect(characterSheet.proficiencies.languages).toEqual([
        { name: 'Common' },
        { name: 'Elvish' },
      ]);
    });

    it('should add proficiency to the requested section only', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const proficiency: AddProficiencyRequest = {
        name: 'Light Armor',
      };

      await service.addProficiency('sheet-1', 'armor', proficiency);

      expect(characterSheet.proficiencies.armor).toEqual([proficiency]);

      expect(characterSheet.proficiencies.languages).toEqual([]);
      expect(characterSheet.proficiencies.tools).toEqual([]);
      expect(characterSheet.proficiencies.weapons).toEqual([]);
    });
  });

  describe('removeProficiency', () => {
    it('should remove a proficiency at the requested index', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheet.proficiencies.languages = [
        { name: 'Common' },
        { name: 'Elvish' },
        { name: 'Dwarvish' },
      ];

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      await service.removeProficiency('sheet-1', 'languages', 1);

      expect(characterSheet.proficiencies.languages).toEqual([
        { name: 'Common' },
        { name: 'Dwarvish' },
      ]);
    });

    it('should not modify the original list when removing a proficiency', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      const original = [{ name: 'Common' }, { name: 'Elvish' }];

      characterSheet.proficiencies.languages = original;

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      await service.removeProficiency('sheet-1', 'languages', 0);

      expect(characterSheet.proficiencies.languages).not.toBe(original);
    });
  });

  describe('addDefense', () => {
    it('should add a defense to the requested section', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const defense: AddDefenseRequest = {
        key: DamageType.FIRE,
        category: DefenseCategory.DAMAGE,
      };

      await service.addDefense('sheet-1', DefenseType.RESISTANCE, defense);

      expect(characterSheet.defenses[DefenseType.RESISTANCE]).toEqual([
        defense,
      ]);

      expect(characterSheetRepository.save).toHaveBeenCalledWith(
        characterSheet,
      );
    });

    it('should preserve existing defenses', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheet.defenses[DefenseType.RESISTANCE] = [
        {
          key: DamageType.FIRE,
          category: DefenseCategory.DAMAGE,
          notes: null,
        },
      ];

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      const defense: AddDefenseRequest = {
        key: 'cold',
        category: DefenseCategory.DAMAGE,
      };

      await service.addDefense('sheet-1', DefenseType.RESISTANCE, defense);

      expect(characterSheet.defenses[DefenseType.RESISTANCE]).toEqual([
        {
          key: DamageType.FIRE,
          category: DefenseCategory.DAMAGE,
          notes: null,
        },
        defense,
      ]);
    });
  });

  describe('removeDefense', () => {
    it('should remove a defense at the requested index', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheet.defenses[DefenseType.RESISTANCE] = [
        {
          key: DamageType.FIRE,
          category: DefenseCategory.DAMAGE,
          notes: null,
        },
        {
          key: DamageType.COLD,
          category: DefenseCategory.DAMAGE,
          notes: null,
        },
      ];

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      await service.removeDefense('sheet-1', DefenseType.RESISTANCE, 0);

      expect(characterSheet.defenses[DefenseType.RESISTANCE]).toEqual([
        {
          key: DamageType.COLD,
          category: DefenseCategory.DAMAGE,
          notes: null,
        },
      ]);
    });

    it('should remove only the defense from the requested section', async () => {
      const characterSheet = service.createCharacterSheet('character-1');

      characterSheet.defenses[DefenseType.RESISTANCE] = [
        {
          key: DamageType.FIRE,
          category: DefenseCategory.DAMAGE,
          notes: null,
        },
      ];

      characterSheet.defenses[DefenseType.IMMUNITY] = [
        {
          key: DamageType.POISON,
          category: DefenseCategory.DAMAGE,
          notes: null,
        },
      ];

      characterSheetRepository.findById.mockResolvedValue(characterSheet);
      characterSheetRepository.save.mockResolvedValue(characterSheet);

      await service.removeDefense('sheet-1', DefenseType.RESISTANCE, 0);

      expect(characterSheet.defenses[DefenseType.RESISTANCE]).toEqual([]);

      expect(characterSheet.defenses[DefenseType.IMMUNITY]).toEqual([
        {
          key: DamageType.POISON,
          category: DefenseCategory.DAMAGE,
          notes: null,
        },
      ]);
    });
  });
});
