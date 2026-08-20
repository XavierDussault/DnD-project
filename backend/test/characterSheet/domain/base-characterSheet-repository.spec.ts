import {
  transformConditionsFromPrisma,
  transformProficienciesFromPrisma,
  transformSavingThrowsFromPrisma,
  transformSkillsFromPrisma,
  transformSkillsToPrisma,
  transformSpeedsFromPrisma,
} from 'src/characterSheet/application/skillMapper';
import {
  BaseCharacterSheetRepository,
  CharacterSheetBaseData,
} from 'src/characterSheet/domain/base-characterSheet.repository';
import {
  CharacterProficiencies,
  CharacterSheet,
  OverrideSavingThrow,
  OverrideSkill,
  OverrideSpeed,
} from 'src/characterSheet/domain/characterSheet';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { DefenseCategory } from '~dtos/enums/defense-category';
import { DefenseType } from '~dtos/enums/defense-type';
import { ArmorCategoryName } from '~dtos/enums/equipment/armor-category-name';
import { ToolName } from '~dtos/enums/equipment/tools/tool-name';
import { WeaponGroupName } from '~dtos/enums/equipment/weapon-classification';
import { LanguageName } from '~dtos/enums/languages/language-name';
import { ProficiencyLevel } from '~dtos/enums/Proficiency-level';
import { SightType } from '~dtos/enums/sight-type';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';

jest.mock('src/characterSheet/application/skillMapper', () => ({
  transformConditionsFromPrisma: jest.fn(),
  transformProficienciesFromPrisma: jest.fn(),
  transformSavingThrowsFromPrisma: jest.fn(),
  transformSkillsFromPrisma: jest.fn(),
  transformSkillsToPrisma: jest.fn(),
  transformSpeedsFromPrisma: jest.fn(),
}));

class TestCharacterSheetRepository extends BaseCharacterSheetRepository<{
  id: string;
  characterId: string;
  heroicInspiration: boolean;
  hitPoints: CharacterSheetBaseData['hitPoints'];
  speeds: CharacterSheetBaseData['speeds'];
  initiative: CharacterSheetBaseData['initiative'];
  armorClass: CharacterSheetBaseData['armorClass'];
  defenses: CharacterSheetBaseData['defenses'];
  conditions: CharacterSheetBaseData['conditions'];
  savingThrows: CharacterSheetBaseData['savingThrows'];
  senses: CharacterSheetBaseData['senses'];
  skills: CharacterSheetBaseData['skills'];
  proficiencies: CharacterSheetBaseData['proficiencies'];
}> {
  saveToDb = jest.fn();
  findOneFromDbById = jest.fn();
}

describe('BaseCharacterSheetRepository', () => {
  let repository: TestCharacterSheetRepository;

  const rawDbCharacterSheet: CharacterSheetBaseData = {
    id: 'sheet-1',
    characterId: 'char-1',
    heroicInspiration: true,

    hitPoints: {
      currentHP: 25,
      temporaryHP: 5,
      maxHpModifier: 2,
      deathSaves: {
        success: 1,
        failure: 0,
      },
    },

    speeds: {
      [SpeedType.WALKING]: {
        speed: 30,
      },
      [SpeedType.BURROWING]: {
        speed: 0,
      },
      [SpeedType.CLIMBING]: {
        speed: 0,
      },
      [SpeedType.FLYING]: {
        speed: 0,
      },
      [SpeedType.SWIMMING]: {
        speed: 0,
      },
      display: '30 ft.',
    },

    initiative: {
      modifier: 3,
      abilityModifier: Ability.DEXTERITY,
      notes: 'Fast reflexes',
    },

    armorClass: {
      currentAC: {
        score: 15,
      },
      baseAC: {
        score: 12,
      },
      magicBonuses: {
        score: 2,
      },
      additionalBonus: {
        score: 1,
      },
    },

    defenses: {
      [DefenseType.RESISTANCE]: [
        {
          key: DamageType.FIRE,
          category: 'damage',
          notes: 'notes',
        },
      ],
      [DefenseType.IMMUNITY]: [],
      [DefenseType.VULNERABILITY]: [],
    },

    conditions: {
      [Condition.BLINDED]: false,
      [Condition.CHARMED]: false,
      [Condition.DEAFENED]: false,
      [Condition.FRIGHTENED]: false,
      [Condition.GRAPPLED]: false,
      [Condition.INCAPACITATED]: false,
      [Condition.INVISIBLE]: false,
      [Condition.PARALYZED]: false,
      [Condition.PETRIFIED]: false,
      [Condition.POISONED]: false,
      [Condition.PRONE]: false,
      [Condition.RESTRAINED]: false,
      [Condition.STUNNED]: false,
      [Condition.UNCONSCIOUS]: false,
      exhaustionLevel: 0,
    } as CharacterSheetBaseData['conditions'],

    savingThrows: {} as CharacterSheetBaseData['savingThrows'],

    senses: {
      passivePerception: {
        score: 15,
      },
      passiveInvestigation: {
        score: 12,
      },
      passiveInsight: {
        score: 13,
      },
      [SightType.BLINDSIGHT]: {
        score: 60,
      },
      [SightType.DARKVISION]: {
        score: 60,
      },
      [SightType.TREMORSENSE]: {
        score: 60,
      },
      [SightType.TRUESIGHT]: {
        score: 60,
      },
    } as CharacterSheetBaseData['senses'],

    skills: {
      Acrobatics: {
        overrideScore: {
          score: 5,
        },
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      AnimalHandling: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Arcana: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Athletics: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Deception: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      History: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Insight: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Intimidation: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Investigation: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Medicine: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Nature: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Perception: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Performance: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Persuasion: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Religion: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      SleightOfHand: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Stealth: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
      Survival: {
        overrideScore: {},
        additionalBonus: {},
        magicBonus: {},
        proficiencyLevel: {},
        statOverride: {},
      },
    } as CharacterSheetBaseData['skills'],

    proficiencies: {
      armor: [
        {
          name: 'Light Armor',
        },
      ],
      weapons: [
        {
          name: 'Simple Weapons',
        },
      ],
      tools: [],
      languages: [
        {
          name: 'Common',
        },
      ],
    },
  };

  const expectedSpeeds: Record<SpeedType, OverrideSpeed> & {
    display: SpeedType;
  } = {
    [SpeedType.WALKING]: {
      speed: 30,
    },
    [SpeedType.BURROWING]: {
      speed: 0,
    },
    [SpeedType.CLIMBING]: {
      speed: 0,
    },
    [SpeedType.FLYING]: {
      speed: 0,
    },
    [SpeedType.SWIMMING]: {
      speed: 0,
    },
    display: SpeedType.WALKING,
  };

  const expectedConditions: Record<Condition, boolean> & {
    exhaustionLevel: number;
  } = {
    [Condition.BLINDED]: false,
    [Condition.CHARMED]: false,
    [Condition.DEAFENED]: false,
    [Condition.FRIGHTENED]: false,
    [Condition.GRAPPLED]: false,
    [Condition.INCAPACITATED]: false,
    [Condition.INVISIBLE]: false,
    [Condition.PARALYZED]: false,
    [Condition.PETRIFIED]: false,
    [Condition.POISONED]: false,
    [Condition.PRONE]: true,
    [Condition.RESTRAINED]: false,
    [Condition.STUNNED]: false,
    [Condition.UNCONSCIOUS]: false,
    exhaustionLevel: 2,
  };

  const expectedSavingThrows: Record<Ability, OverrideSavingThrow> = {
    [Ability.DEXTERITY]: {
      overrideScore: {
        score: 3,
      },
      magicBonus: {
        score: 0,
      },
      additionalBonus: {
        score: 0,
      },
      proficiencyLevel: {
        level: ProficiencyLevel.PROFICIENT,
        notes: 'Good at dodging',
      },
    },
    [Ability.STRENGTH]: {
      overrideScore: {
        score: 1,
      },
      magicBonus: {
        score: 0,
      },
      additionalBonus: {
        score: 0,
      },
      proficiencyLevel: {
        level: ProficiencyLevel.NOT_PROFICIENT,
        notes: 'Not very strong',
      },
    },
    [Ability.CONSTITUTION]: {
      overrideScore: {
        score: 2,
      },
      magicBonus: {
        score: 0,
      },
      additionalBonus: {
        score: 0,
      },
      proficiencyLevel: {
        level: ProficiencyLevel.HALF_PROFICIENT,
        notes: 'Average health',
      },
    },
    [Ability.INTELLIGENCE]: {
      overrideScore: {
        score: 4,
      },
      magicBonus: {
        score: 0,
      },
      additionalBonus: {
        score: 0,
      },
      proficiencyLevel: {
        level: ProficiencyLevel.EXPERTISE,
        notes: 'Very smart',
      },
    },
    [Ability.WISDOM]: {
      overrideScore: {
        score: 3,
      },
      magicBonus: {
        score: 0,
      },
      additionalBonus: {
        score: 0,
      },
      proficiencyLevel: {
        level: ProficiencyLevel.PROFICIENT,
        notes: 'Good perception',
      },
    },
    [Ability.CHARISMA]: {
      overrideScore: {
        score: 5,
      },
      magicBonus: {
        score: 0,
      },
      additionalBonus: {
        score: 0,
      },
      proficiencyLevel: {
        level: ProficiencyLevel.EXPERTISE,
        notes: 'Very persuasive',
      },
    },
  };

  const expectedSkills: Record<SkillName, OverrideSkill> = {
    [SkillName.ACROBATICS]: {
      overrideScore: {
        score: 5,
      },
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.ANIMAL_HANDLING]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.ARCANA]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.ATHLETICS]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.DECEPTION]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.HISTORY]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.INSIGHT]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.INTIMIDATION]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.INVESTIGATION]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.MEDICINE]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.NATURE]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.PERCEPTION]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.PERFORMANCE]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.PERSUASION]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.RELIGION]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.SLEIGHT_OF_HAND]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.STEALTH]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
    [SkillName.SURVIVAL]: {
      overrideScore: {},
      additionalBonus: {},
      magicBonus: {},
      proficiencyLevel: {},
      statOverride: {},
    },
  };

  const expectedProficiencies: CharacterProficiencies = {
    armor: [{ name: ArmorCategoryName.BREASTPLATE }],
    languages: [
      { name: 'Test', notes: 'Custom language' },
      { name: LanguageName.DARAKHUL },
    ],
    tools: [
      { name: 'Custom Tool', notes: 'Custom tool' },
      { name: ToolName.BAGPIPES },
    ],
    weapons: [{ name: WeaponGroupName.NET }],
  };

  const expectedCharacterSheet: CharacterSheet = {
    ...rawDbCharacterSheet,
    speeds: { ...expectedSpeeds },
    initiative: {
      modifier: 3,
      abilityModifier: Ability.DEXTERITY,
      notes: 'Fast reflexes',
    },
    conditions: expectedConditions,
    savingThrows: expectedSavingThrows,
    skills: expectedSkills,
    proficiencies: expectedProficiencies,
    characterId: 'char-1',
    heroicInspiration: true,
    defenses: {
      Immunity: [],
      Resistance: [
        {
          key: DamageType.FIRE,
          category: DefenseCategory.DAMAGE,
          notes: 'notes',
        },
      ],
      Vulnerability: [],
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();

    repository = new TestCharacterSheetRepository();

    jest.mocked(transformSpeedsFromPrisma).mockReturnValue(expectedSpeeds);

    jest
      .mocked(transformConditionsFromPrisma)
      .mockReturnValue(expectedConditions);

    jest
      .mocked(transformSavingThrowsFromPrisma)
      .mockReturnValue(expectedSavingThrows);

    jest.mocked(transformSkillsFromPrisma).mockReturnValue(expectedSkills);

    jest
      .mocked(transformProficienciesFromPrisma)
      .mockReturnValue(expectedProficiencies);

    jest
      .mocked(transformSkillsToPrisma)
      .mockReturnValue(rawDbCharacterSheet.skills);
  });

  describe('save', () => {
    it('should map the character sheet to db data, persist it, then return the mapped saved character sheet', async () => {
      repository.saveToDb.mockResolvedValue(rawDbCharacterSheet);

      const result = await repository.save(expectedCharacterSheet);

      expect(transformSkillsToPrisma).toHaveBeenCalledWith(
        expectedCharacterSheet.skills,
      );

      expect(repository.saveToDb).toHaveBeenCalledWith(
        expect.objectContaining<Partial<CharacterSheetBaseData>>({
          id: 'sheet-1',
          characterId: 'char-1',
          heroicInspiration: true,
          hitPoints: expectedCharacterSheet.hitPoints,
          speeds: expectedCharacterSheet.speeds,
          initiative: expectedCharacterSheet.initiative,
          armorClass: expectedCharacterSheet.armorClass,
          defenses: expectedCharacterSheet.defenses,
          conditions: expectedCharacterSheet.conditions,
          savingThrows: expectedCharacterSheet.savingThrows,
          senses: expectedCharacterSheet.senses,
          proficiencies: expectedCharacterSheet.proficiencies,
          skills: rawDbCharacterSheet.skills,
        }),
      );

      expect(result).toEqual(expectedCharacterSheet);
    });

    it('should use the transformed skills when saving', async () => {
      const transformedSkills: Record<string, OverrideSkill> = {
        [SkillName.STEALTH]: {
          overrideScore: {
            score: 10,
          },
          additionalBonus: {
            score: 0,
          },
          magicBonus: {
            score: 0,
          },
          proficiencyLevel: {
            level: ProficiencyLevel.EXPERTISE,
          },
          statOverride: {
            ability: Ability.DEXTERITY,
          },
        },
      };

      jest.mocked(transformSkillsToPrisma).mockReturnValue(transformedSkills);

      repository.saveToDb.mockResolvedValue(rawDbCharacterSheet);

      await repository.save(expectedCharacterSheet);

      expect(repository.saveToDb).toHaveBeenCalledWith(
        expect.objectContaining({
          skills: transformedSkills,
        }),
      );
    });
  });

  describe('findById', () => {
    it('should return the mapped character sheet when found', async () => {
      repository.findOneFromDbById.mockResolvedValue(rawDbCharacterSheet);

      const result = await repository.findById('sheet-1');

      expect(repository.findOneFromDbById).toHaveBeenCalledWith('sheet-1');

      expect(result).toEqual(expectedCharacterSheet);
    });

    it('should transform speeds from Prisma data', async () => {
      repository.findOneFromDbById.mockResolvedValue(rawDbCharacterSheet);

      await repository.findById('sheet-1');

      expect(transformSpeedsFromPrisma).toHaveBeenCalledWith(
        rawDbCharacterSheet.speeds,
      );
    });

    it('should transform conditions from Prisma data', async () => {
      repository.findOneFromDbById.mockResolvedValue(rawDbCharacterSheet);

      await repository.findById('sheet-1');

      expect(transformConditionsFromPrisma).toHaveBeenCalledWith(
        rawDbCharacterSheet.conditions,
      );
    });

    it('should transform saving throws from Prisma data', async () => {
      repository.findOneFromDbById.mockResolvedValue(rawDbCharacterSheet);

      await repository.findById('sheet-1');

      expect(transformSavingThrowsFromPrisma).toHaveBeenCalledWith(
        rawDbCharacterSheet.savingThrows,
      );
    });

    it('should transform skills from Prisma data', async () => {
      repository.findOneFromDbById.mockResolvedValue(rawDbCharacterSheet);

      await repository.findById('sheet-1');

      expect(transformSkillsFromPrisma).toHaveBeenCalledWith(
        rawDbCharacterSheet.skills,
      );
    });

    it('should transform proficiencies from Prisma data', async () => {
      repository.findOneFromDbById.mockResolvedValue(rawDbCharacterSheet);

      await repository.findById('sheet-1');

      expect(transformProficienciesFromPrisma).toHaveBeenCalledWith(
        rawDbCharacterSheet.proficiencies,
      );
    });

    it('should map a valid ability modifier to an Ability enum value', async () => {
      repository.findOneFromDbById.mockResolvedValue({
        ...rawDbCharacterSheet,
        initiative: {
          ...rawDbCharacterSheet.initiative,
          abilityModifier: Ability.DEXTERITY,
        },
      });

      const result = await repository.findById('sheet-1');

      expect(result.initiative.abilityModifier).toBe(Ability.DEXTERITY);
    });

    it('should map a missing ability modifier to undefined', async () => {
      repository.findOneFromDbById.mockResolvedValue({
        ...rawDbCharacterSheet,
        initiative: {
          ...rawDbCharacterSheet.initiative,
          abilityModifier: undefined,
        },
      });

      const result = await repository.findById('sheet-1');

      expect(result.initiative.abilityModifier).toBeUndefined();
    });

    it('should map an invalid ability modifier to undefined', async () => {
      repository.findOneFromDbById.mockResolvedValue({
        ...rawDbCharacterSheet,
        initiative: {
          ...rawDbCharacterSheet.initiative,
          abilityModifier: 'invalid-ability',
        },
      });

      const result = await repository.findById('sheet-1');

      expect(result.initiative.abilityModifier).toBeUndefined();
    });
  });
});
