import {
  transformConditionsFromPrisma,
  transformProficienciesFromPrisma,
  transformSavingThrowsFromPrisma,
  transformSkillsFromPrisma,
  transformSkillsToPrisma,
  transformSpeedsFromPrisma,
} from 'src/characterSheet/application/skillMapper';
import {
  OverrideScore,
  OverrideSkill,
} from 'src/characterSheet/domain/characterSheet';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { ArmorCategoryName } from '~dtos/enums/equipment/armor-category-name';
import { ToolName } from '~dtos/enums/equipment/tools/tool-name';
import { WeaponGroupName } from '~dtos/enums/equipment/weapon-classification';
import { LanguageName } from '~dtos/enums/languages/language-name';
import { ProficiencyLevel } from '~dtos/enums/Proficiency-level';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';

describe('skillMapper', () => {
  describe('transformSkillsToPrisma', () => {
    it('should transform skill enum keys to Prisma keys', () => {
      const skills = {
        [SkillName.ACROBATICS]: {
          overrideScore: { score: 2 },
          magicBonus: { score: 1 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {
            level: ProficiencyLevel.PROFICIENT,
            notes: 'Agile',
          },
          statOverride: {
            ability: Ability.DEXTERITY,
            notes: 'Dex based',
          },
        },
        [SkillName.ANIMAL_HANDLING]: {
          overrideScore: { score: 3 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 1 },
          proficiencyLevel: {
            level: ProficiencyLevel.EXPERTISE,
          },
          statOverride: {
            ability: Ability.WISDOM,
          },
        },
      } as Record<SkillName, OverrideSkill>;

      const result = transformSkillsToPrisma(skills);

      expect(result).toEqual({
        Acrobatics: skills[SkillName.ACROBATICS],
        AnimalHandling: skills[SkillName.ANIMAL_HANDLING],
      });
    });

    it('should preserve skill data when transforming keys', () => {
      const skill = {
        overrideScore: { score: 5 },
        magicBonus: { score: 2 },
        additionalBonus: { score: 1 },
        proficiencyLevel: {
          level: ProficiencyLevel.EXPERTISE,
          notes: 'Expertise',
        },
        statOverride: {
          ability: Ability.INTELLIGENCE,
          notes: 'Special case',
        },
      };

      const result = transformSkillsToPrisma({
        [SkillName.ARCANA]: skill,
      } as Record<SkillName, OverrideSkill>);

      expect(result).toEqual({
        Arcana: skill,
      });
    });
  });

  describe('transformSkillsFromPrisma', () => {
    it('should transform Prisma skill keys to SkillName keys', () => {
      const skills = {
        Acrobatics: {
          overrideScore: { score: 2 },
          magicBonus: { score: 1 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {
            level: ProficiencyLevel.PROFICIENT,
            notes: 'Agile',
          },
          statOverride: {
            ability: Ability.DEXTERITY,
            notes: 'Dex based',
          },
        },
        Stealth: {
          overrideScore: { score: 5 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 2 },
          proficiencyLevel: {
            level: ProficiencyLevel.EXPERTISE,
            notes: 'Expert',
          },
          statOverride: {
            ability: Ability.DEXTERITY,
            notes: 'Dex based',
          },
        },
      } as Record<
        SkillName,
        {
          overrideScore: OverrideScore;
          magicBonus: OverrideScore;
          additionalBonus: OverrideScore;
          proficiencyLevel: { level?: string; notes?: string };
          statOverride: { ability?: string; notes?: string };
        }
      >;

      const result = transformSkillsFromPrisma(skills);

      expect(result).toEqual({
        [SkillName.ACROBATICS]: {
          overrideScore: { score: 2 },
          magicBonus: { score: 1 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {
            level: ProficiencyLevel.PROFICIENT,
            notes: 'Agile',
          },
          statOverride: {
            ability: Ability.DEXTERITY,
            notes: 'Dex based',
          },
        },
        [SkillName.STEALTH]: {
          overrideScore: { score: 5 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 2 },
          proficiencyLevel: {
            level: ProficiencyLevel.EXPERTISE,
            notes: 'Expert',
          },
          statOverride: {
            ability: Ability.DEXTERITY,
            notes: 'Dex based',
          },
        },
      });
    });

    it('should map an invalid proficiency level to undefined', () => {
      const result = transformSkillsFromPrisma({
        Acrobatics: {
          overrideScore: { score: 2 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {
            level: 'invalid-proficiency',
            notes: 'Invalid',
          },
          statOverride: {},
        },
      });

      expect(result[SkillName.ACROBATICS].proficiencyLevel).toEqual({
        level: undefined,
        notes: 'Invalid',
      });
    });

    it('should map an invalid ability to undefined', () => {
      const result = transformSkillsFromPrisma({
        Acrobatics: {
          overrideScore: { score: 2 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {},
          statOverride: {
            ability: 'invalid-ability',
            notes: 'Invalid',
          },
        },
      });

      expect(result[SkillName.ACROBATICS].statOverride).toEqual({
        ability: undefined,
        notes: 'Invalid',
      });
    });

    it('should map missing proficiency and ability values to undefined', () => {
      const result = transformSkillsFromPrisma({
        Acrobatics: {
          overrideScore: { score: 2 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {},
          statOverride: {},
        },
      });

      expect(result[SkillName.ACROBATICS].proficiencyLevel).toEqual({
        level: undefined,
        notes: undefined,
      });

      expect(result[SkillName.ACROBATICS].statOverride).toEqual({
        ability: undefined,
        notes: undefined,
      });
    });

    it('should map an invalid Prisma skill key to undefined', () => {
      const result = transformSkillsFromPrisma({
        InvalidSkill: {
          overrideScore: { score: 2 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {},
          statOverride: {},
        },
      });

      expect(result).toHaveProperty('undefined');
    });
  });

  describe('transformSavingThrowsFromPrisma', () => {
    it('should transform Prisma ability keys to Ability keys', () => {
      const savingThrows = {
        [Ability.STRENGTH]: {
          overrideScore: { score: 2 },
          magicBonus: { score: 1 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {
            level: ProficiencyLevel.PROFICIENT,
            notes: 'Strong',
          },
        },
        [Ability.DEXTERITY]: {
          overrideScore: { score: 3 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 2 },
          proficiencyLevel: {
            level: ProficiencyLevel.EXPERTISE,
          },
        },
      };

      const result = transformSavingThrowsFromPrisma(savingThrows);

      expect(result).toEqual(savingThrows);
    });

    it('should map an invalid proficiency level to undefined', () => {
      const result = transformSavingThrowsFromPrisma({
        [Ability.STRENGTH]: {
          overrideScore: { score: 2 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {
            level: 'invalid-proficiency',
          },
        },
      });

      expect(result[Ability.STRENGTH].proficiencyLevel.level).toBeUndefined();
    });

    it('should preserve proficiency notes when the level is invalid', () => {
      const result = transformSavingThrowsFromPrisma({
        [Ability.STRENGTH]: {
          overrideScore: { score: 2 },
          magicBonus: { score: 0 },
          additionalBonus: { score: 0 },
          proficiencyLevel: {
            level: 'invalid-proficiency',
            notes: 'Keep this note',
          },
        },
      });

      expect(result[Ability.STRENGTH].proficiencyLevel).toEqual({
        level: undefined,
        notes: 'Keep this note',
      });
    });
  });

  describe('transformConditionsFromPrisma', () => {
    it('should transform valid conditions', () => {
      const conditions = {
        [Condition.BLINDED]: true,
        [Condition.POISONED]: false,
      };

      const result = transformConditionsFromPrisma(conditions);

      expect(result).toEqual({
        [Condition.BLINDED]: true,
        [Condition.POISONED]: false,
      });
    });

    it('should map exhaustionLevel separately', () => {
      const result = transformConditionsFromPrisma({
        [Condition.BLINDED]: true,
        exhaustionLevel: 3,
      });

      expect(result).toEqual({
        [Condition.BLINDED]: true,
        exhaustionLevel: 3,
      });
    });

    it('should ignore unknown conditions', () => {
      const result = transformConditionsFromPrisma({
        [Condition.BLINDED]: true,
        UnknownCondition: true,
      });

      expect(result).toEqual({
        [Condition.BLINDED]: true,
      });
    });

    it('should preserve false condition values', () => {
      const result = transformConditionsFromPrisma({
        [Condition.BLINDED]: false,
      });

      expect(result[Condition.BLINDED]).toBe(false);
    });
  });

  describe('transformSpeedsFromPrisma', () => {
    it('should transform valid speed types', () => {
      const speeds = {
        [SpeedType.WALKING]: {
          speed: 30,
          notes: 'Normal speed',
        },
        [SpeedType.FLYING]: {
          speed: 60,
        },
      };

      const result = transformSpeedsFromPrisma(speeds);

      expect(result).toEqual({
        [SpeedType.WALKING]: {
          speed: 30,
          notes: 'Normal speed',
        },
        [SpeedType.FLYING]: {
          speed: 60,
        },
      });
    });

    it('should transform the display value to a SpeedType', () => {
      const result = transformSpeedsFromPrisma({
        [SpeedType.WALKING]: {
          speed: 30,
        },
        [SpeedType.BURROWING]: {
          speed: 30,
        },
        [SpeedType.CLIMBING]: {
          speed: 30,
        },
        [SpeedType.FLYING]: {
          speed: 30,
        },
        [SpeedType.SWIMMING]: {
          speed: 30,
        },
        display: SpeedType.WALKING as never,
      });

      expect(result.display).toBe(SpeedType.WALKING);
    });

    it('should map an invalid display value to undefined', () => {
      const result = transformSpeedsFromPrisma({
        display: 'InvalidSpeed',
      } as Record<string, { speed?: number; notes?: string }> & {
        display?: string;
      });

      expect(result.display).toBeUndefined();
    });

    it('should ignore unknown speed types', () => {
      const result = transformSpeedsFromPrisma({
        InvalidSpeed: {
          speed: 50,
        },
      });

      expect(result).toEqual({});
    });

    it('should ignore speed values that are not objects', () => {
      const result = transformSpeedsFromPrisma({
        [SpeedType.WALKING]: '30' as never,
      });

      expect(result).toEqual({});
    });
  });

  describe('transformProficienciesFromPrisma', () => {
    it('should transform all proficiency categories', () => {
      const proficiencies = {
        armor: [
          {
            name: ArmorCategoryName.BREASTPLATE,
            notes: 'Light armor',
          },
        ],
        weapons: [
          {
            name: WeaponGroupName.BLOWGUN,
            notes: 'Simple weapons',
          },
        ],
        tools: [
          {
            name: ToolName.THIEVES_TOOLS,
            notes: 'Thieves tools',
          },
        ],
        languages: [
          {
            name: LanguageName.COMMON,
            notes: 'Common',
          },
        ],
      };

      const result = transformProficienciesFromPrisma(proficiencies);

      expect(result).toEqual(proficiencies);
    });

    it('should return empty arrays when proficiency categories are undefined', () => {
      const result = transformProficienciesFromPrisma({});

      expect(result).toEqual({
        armor: [],
        weapons: [],
        tools: [],
        languages: [],
      });
    });

    it('should preserve valid proficiency names', () => {
      const result = transformProficienciesFromPrisma({
        armor: [
          {
            name: ArmorCategoryName.BREASTPLATE,
            notes: 'Light armor',
          },
        ],
      });

      expect(result.armor).toEqual([
        {
          name: ArmorCategoryName.BREASTPLATE,
          notes: 'Light armor',
        },
      ]);
    });

    it('should preserve unknown proficiency names', () => {
      const result = transformProficienciesFromPrisma({
        armor: [
          {
            name: 'Custom Armor',
            notes: 'Custom proficiency',
          },
        ],
      });

      expect(result.armor).toEqual([
        {
          name: 'Custom Armor',
          notes: 'Custom proficiency',
        },
      ]);
    });

    it('should preserve proficiency notes', () => {
      const result = transformProficienciesFromPrisma({
        tools: [
          {
            name: ToolName.THIEVES_TOOLS,
            notes: 'Can pick locks',
          },
        ],
      });

      expect(result.tools).toEqual([
        {
          name: ToolName.THIEVES_TOOLS,
          notes: 'Can pick locks',
        },
      ]);
    });
  });
});
