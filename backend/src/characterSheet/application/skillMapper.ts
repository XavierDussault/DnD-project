import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { ArmorCategoryName } from '~dtos/enums/equipment/armor-category-name';
import { ToolName } from '~dtos/enums/equipment/tools/tool-name';
import { WeaponGroupName } from '~dtos/enums/equipment/weapon-classification';
import { LanguageName } from '~dtos/enums/languages/language-name';
import { ProficiencyLevel } from '~dtos/enums/Proficiency-level';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';
import { PrismaSkill } from '../domain/base-characterSheet.repository';
import {
  CharacterProficiencies,
  OverrideSavingThrow,
  OverrideScore,
  OverrideSkill,
} from '../domain/characterSheet';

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
    [SkillName.MEDICINE]: 'Medicine',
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
    Medicine: SkillName.MEDICINE,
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
): Record<string, PrismaSkill> => {
  const transformed: Record<string, PrismaSkill> = {};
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
          ? Object.values(ProficiencyLevel).find(
              (pf) => pf === skillData.proficiencyLevel.level,
            )
          : undefined,
        notes: skillData.proficiencyLevel?.notes,
      },
      statOverride: {
        ability: skillData.statOverride?.ability
          ? Object.values(Ability).find(
              (ab) => ab === skillData.statOverride.ability,
            )
          : undefined,
        notes: skillData.statOverride?.notes,
      },
    };
  }
  return transformed;
};

// ===== ABILITY MAPPING =====
const prismaKeyToAbility = (prismaKey: string): Ability => {
  return Object.values(Ability).find((ab) => ab === prismaKey);
};

export const transformSavingThrowsFromPrisma = (
  savingThrows: Record<
    string,
    {
      overrideScore: OverrideScore;
      magicBonus: OverrideScore;
      additionalBonus: OverrideScore;
      proficiencyLevel: { level?: string; notes?: string };
    }
  >,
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
          ? Object.values(ProficiencyLevel).find(
              (pf) => pf === throwData.proficiencyLevel.level,
            )
          : undefined,
        notes: throwData.proficiencyLevel?.notes,
      },
    };
  }
  return transformed;
};

// ===== CONDITIONS MAPPING =====
export const transformConditionsFromPrisma = (
  conditions: Record<string, number | boolean>,
): Record<Condition, boolean> & { exhaustionLevel: number } => {
  const transformed: Record<Condition, boolean> & {
    exhaustionLevel: number;
  } = {} as Record<Condition, boolean> & { exhaustionLevel: number };

  for (const [key, value] of Object.entries(conditions)) {
    if (key === 'exhaustionLevel') {
      transformed.exhaustionLevel = value as number;
    } else {
      const condition = Object.values(Condition).find((c) => c === key);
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
    const speedType = Object.values(SpeedType).find((st) => st === key);
    if (speedType && typeof value === 'object') {
      transformed[speedType] = value;
    } else if (key === 'display' && typeof value === 'string') {
      const displaySpeedType = Object.values(SpeedType).find(
        (st) => st === value,
      );
      transformed.display = displaySpeedType;
    }
  }

  return transformed;
};

const mapProficiencyList = <T extends string>(
  items: { name: string; notes?: string }[] | undefined,
  enumValues: readonly T[],
): { name: T; notes?: string }[] => {
  if (!items) {
    return [];
  }

  return items.map((item) => {
    const matched = enumValues.find((value) => value === item.name);
    return {
      name: (matched ?? item.name) as T,
      notes: item.notes,
    };
  });
};

export const transformProficienciesFromPrisma = (proficiencies: {
  armor?: { name: string; notes?: string }[];
  weapons?: { name: string; notes?: string }[];
  tools?: { name: string; notes?: string }[];
  languages?: { name: string; notes?: string }[];
}): CharacterProficiencies => {
  return {
    armor: mapProficiencyList(
      proficiencies.armor,
      Object.values(ArmorCategoryName),
    ),
    weapons: mapProficiencyList(
      proficiencies.weapons,
      Object.values(WeaponGroupName),
    ),
    tools: mapProficiencyList(proficiencies.tools, Object.values(ToolName)),
    languages: mapProficiencyList(
      proficiencies.languages,
      Object.values(LanguageName),
    ),
  };
};
