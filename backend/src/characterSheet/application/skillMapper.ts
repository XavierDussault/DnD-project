import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { ProficiencyLevel } from '~dtos/enums/Proficiency-level';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';
import { OverrideSavingThrow, OverrideScore, OverrideSkill } from '../domain/characterSheet';

// ===== SKILL NAME MAPPING =====
const skillNameToPrismaKey = (skillName: SkillName): string => {
  const mapping: Record<SkillName, string> = {
    [SkillName.ACROBATICS]: 'Acrobatics',
    [SkillName.ANIMAL_HANDLING]: 'AnimalHandling',
    [SkillName.ARCANA]: 'Arcana',
    [SkillName.ATHLETICS]: 'Athletics',
    [SkillName.DECEPTION]: 'Deception',
    [SkillName.HISTORY]: 'History',
    [SkillName.INSIGHT]: 'Insight',
    [SkillName.INTIMIDATION]: 'Intimidation',
    [SkillName.INVESTIGATION]: 'Investigation',
    [SkillName.MEDECINE]: 'Medicine',
    [SkillName.NATURE]: 'Nature',
    [SkillName.PERCEPTION]: 'Perception',
    [SkillName.PERFORMANCE]: 'Performance',
    [SkillName.PERSUASION]: 'Persuasion',
    [SkillName.RELIGION]: 'Religion',
    [SkillName.SLEIGHT_OF_HAND]: 'SleightOfHand',
    [SkillName.STEALTH]: 'Stealth',
    [SkillName.SURVIVAL]: 'Survival',
  };
  return mapping[skillName];
};

const prismaKeyToSkillName = (prismaKey: string): SkillName => {
  const inverseMapping: Record<string, SkillName> = {
    Acrobatics: SkillName.ACROBATICS,
    AnimalHandling: SkillName.ANIMAL_HANDLING,
    Arcana: SkillName.ARCANA,
    Athletics: SkillName.ATHLETICS,
    Deception: SkillName.DECEPTION,
    History: SkillName.HISTORY,
    Insight: SkillName.INSIGHT,
    Intimidation: SkillName.INTIMIDATION,
    Investigation: SkillName.INVESTIGATION,
    Medicine: SkillName.MEDECINE,
    Nature: SkillName.NATURE,
    Perception: SkillName.PERCEPTION,
    Performance: SkillName.PERFORMANCE,
    Persuasion: SkillName.PERSUASION,
    Religion: SkillName.RELIGION,
    SleightOfHand: SkillName.SLEIGHT_OF_HAND,
    Stealth: SkillName.STEALTH,
    Survival: SkillName.SURVIVAL,
  };
  return inverseMapping[prismaKey];
};

export const transformSkillsToPrisma = (
  skills: Record<SkillName, OverrideSkill>,
): Record<string, OverrideSkill> => {
  const transformed: Record<string, OverrideSkill> = {};
  for (const [skillName, skillData] of Object.entries(skills)) {
    const prismaKey = skillNameToPrismaKey(skillName as SkillName);
    transformed[prismaKey] = skillData;
  }
  return transformed;
};

export const transformSkillsFromPrisma = (
  skills: Record<
      string,
      {
        overrideScore: OverrideScore;
        magicBonus: OverrideScore;
        additionalBonus: OverrideScore;
        proficiencyLevel: { level?: string; notes?: string };
        statOverride: { ability?: string; notes?: string };
      }
    >,
): Record<SkillName, OverrideSkill> => {
  const transformed: Record<SkillName, OverrideSkill> = {} as Record<
    SkillName,
    OverrideSkill
  >;
  for (const [prismaKey, skillData] of Object.entries(skills)) {
    const skillName = prismaKeyToSkillName(prismaKey);
    transformed[skillName] = {
      overrideScore: skillData.overrideScore,
      magicBonus: skillData.magicBonus,
      additionalBonus: skillData.additionalBonus,
      proficiencyLevel: {
        level: skillData.proficiencyLevel?.level
          ? (Object.values(ProficiencyLevel).find(
              (pf) => pf === skillData.proficiencyLevel.level,
            ) as ProficiencyLevel)
          : undefined,
        notes: skillData.proficiencyLevel?.notes,
      },
      statOverride: {
        ability: skillData.statOverride?.ability
          ? (Object.values(Ability).find(
              (ab) => ab === skillData.statOverride.ability,
            ) as Ability)
          : undefined,
        notes: skillData.statOverride?.notes,
      },
    };
  }
  return transformed;
};

// ===== ABILITY MAPPING =====
const prismaKeyToAbility = (prismaKey: string): Ability => {
  return Object.values(Ability).find((ab) => ab === prismaKey) as Ability;
};

export const transformSavingThrowsFromPrisma = (
  savingThrows: Record<string, {
      overrideScore: OverrideScore;
      magicBonus: OverrideScore;
      additionalBonus: OverrideScore;
      proficiencyLevel: { level?: string; notes?: string };
    }>,
): Record<Ability, OverrideSavingThrow> => {
  const transformed: Record<Ability, OverrideSavingThrow> = {} as Record<
    Ability,
    OverrideSavingThrow
  >;
  for (const [prismaKey, throwData] of Object.entries(savingThrows)) {
    const ability = prismaKeyToAbility(prismaKey);
    transformed[ability] = {
      overrideScore: throwData.overrideScore,
      magicBonus: throwData.magicBonus,
      additionalBonus: throwData.additionalBonus,
      proficiencyLevel: {
        level: throwData.proficiencyLevel?.level
          ? (Object.values(ProficiencyLevel).find(
              (pf) => pf === throwData.proficiencyLevel.level,
            ) as ProficiencyLevel)
          : undefined,
        notes: throwData.proficiencyLevel?.notes,
      },
    };
  }
  return transformed;
};

// ===== CONDITIONS MAPPING =====
export const transformConditionsFromPrisma = (
  conditions: Record<string, number|boolean>,
): Record<Condition, boolean> & { exhaustionLevel?: number } => {
  const transformed: Record<Condition, boolean> & {
    exhaustionLevel?: number;
  } = {} as Record<Condition, boolean> & { exhaustionLevel?: number };

  for (const [key, value] of Object.entries(conditions)) {
    if (key === 'exhaustionLevel') {
      transformed.exhaustionLevel = value as number;
    } else {
      const condition = Object.values(Condition).find(
        (c) => c === key,
      ) as Condition;
      if (condition) {
        transformed[condition] = value as boolean;
      }
    }
  }
  return transformed;
};

// ===== SPEED TYPE MAPPING =====

export const transformSpeedsFromPrisma = (
  speeds: Record<string, { speed?: number; notes?: string }> & {
    display?: string;
  },
): Record<SpeedType, { speed?: number; notes?: string }> & {
  display: SpeedType;
} => {
  const transformed: Record<SpeedType, { speed?: number; notes?: string }> & {
    display: SpeedType;
  } = {} as Record<SpeedType, { speed?: number; notes?: string }> & {
    display: SpeedType;
  };

  for (const [key, value] of Object.entries(speeds)) {
    const speedType = Object.values(SpeedType).find(
      (st) => st === key,
    ) as SpeedType;
    if (speedType && typeof value === 'object') {
      transformed[speedType] = value;
    }
    else if (key === 'display' && typeof value === 'string') {
      const displaySpeedType = Object.values(SpeedType).find(
        (st) => st === value,
      ) as SpeedType;
      transformed.display = displaySpeedType;
    }
  }

  return transformed;
};
