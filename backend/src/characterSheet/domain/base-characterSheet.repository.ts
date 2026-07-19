import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { DefenseType } from '~dtos/enums/defense-type';
import { SightType } from '~dtos/enums/sight-type';
import { SpeedType } from '~dtos/enums/speed-type';
import {
  transformConditionsFromPrisma,
  transformProficienciesFromPrisma,
  transformSavingThrowsFromPrisma,
  transformSkillsFromPrisma,
  transformSkillsToPrisma,
  transformSpeedsFromPrisma,
} from '../application/skillMapper';
import {
  CharacterSheet,
  OverrideRange,
  OverrideScore,
  OverrideSpeed,
} from './characterSheet';

export type CharacterSheetBaseData = {
  id: string;
  characterId: string;
  heroicInspiration: boolean;
  hitPoints: {
    currentHP: number;
    temporaryHP?: number;
    maxHpModifier?: number;
  };
  speeds: Record<SpeedType, OverrideSpeed> & {
    display: string;
  };
  initiative: { modifier?: number; abilityModifier?: string; notes?: string };
  armorClass: {
    currentAC: OverrideScore;
    baseAC: OverrideScore;
    magicBonuses: OverrideScore;
    additionalBonus: OverrideScore;
  };
  defenses: Record<
    DefenseType,
    { key: string; category: string; qualifier?: string; notes?: string }[]
  >;
  conditions: Record<Condition, boolean> & { exhaustionLevel?: number };
  savingThrows: Record<
    Ability,
    {
      overrideScore: OverrideScore;
      magicBonus: OverrideScore;
      additionalBonus: OverrideScore;
      proficiencyLevel: { level?: string; notes?: string };
    }
  >;
  senses: {
    passivePerception: OverrideScore;
    passiveInvestigation: OverrideScore;
    passiveInsight: OverrideScore;
  } & Record<SightType, OverrideRange>;
  skills: Record<
    string,
    {
      overrideScore: OverrideScore;
      magicBonus: OverrideScore;
      additionalBonus: OverrideScore;
      proficiencyLevel: { level?: string; notes?: string };
      statOverride: { ability?: string; notes?: string };
    }
  >;
  proficiencies: {
    armor: { name: string; notes?: string }[];
    weapons: { name: string; notes?: string }[];
    tools: { name: string; notes?: string }[];
    languages: { name: string; notes?: string }[];
  };
};

export abstract class BaseCharacterSheetRepository<TDbModel> {
  abstract saveToDb(data: CharacterSheetBaseData): Promise<TDbModel>;
  abstract findOneFromDbById(id: string): Promise<TDbModel>;

  async save(characterSheet: CharacterSheet): Promise<CharacterSheet> {
    const baseData = this.mapCharacterSheetToDbData(characterSheet);
    const saved = await this.saveToDb(baseData);
    return this.mapToCharacterSheet(saved);
  }

  async findById(id: string): Promise<CharacterSheet> {
    const result = await this.findOneFromDbById(id);
    return this.mapToCharacterSheet(result);
  }

  private mapToCharacterSheet(data): CharacterSheet {
    return {
      id: data.id,
      characterId: data.characterId,
      heroicInspiration: data.heroicInspiration,
      hitPoints: {
        currentHP: data.hitPoints.currentHP,
        temporaryHP: data.hitPoints.temporaryHP,
        maxHpModifier: data.hitPoints.maxHpModifier,
      },
      speeds: transformSpeedsFromPrisma(data.speeds),
      initiative: {
        modifier: data.initiative.modifier,
        abilityModifier: data.initiative.abilityModifier
          ? Object.values(Ability).find(
              (ab) => ab === data.initiative.abilityModifier,
            )
          : undefined,
        notes: data.initiative.notes,
      },
      armorClass: data.armorClass,
      defenses: data.defenses,
      conditions: transformConditionsFromPrisma(data.conditions),
      savingThrows: transformSavingThrowsFromPrisma(data.savingThrows),
      senses: data.senses,
      skills: transformSkillsFromPrisma(data.skills),
      proficiencies: transformProficienciesFromPrisma(data.proficiencies),
    };
  }

  private mapCharacterSheetToDbData(
    characterSheet: CharacterSheet,
  ): CharacterSheetBaseData {
    return {
      id: characterSheet.id,
      characterId: characterSheet.characterId,
      heroicInspiration: characterSheet.heroicInspiration,
      hitPoints: characterSheet.hitPoints,
      speeds: characterSheet.speeds,
      initiative: {
        modifier: characterSheet.initiative.modifier,
        abilityModifier: characterSheet.initiative.abilityModifier,
        notes: characterSheet.initiative.notes,
      },
      armorClass: characterSheet.armorClass,
      conditions: characterSheet.conditions,
      defenses: characterSheet.defenses,
      savingThrows: characterSheet.savingThrows,
      senses: characterSheet.senses,
      skills: transformSkillsToPrisma(characterSheet.skills),
      proficiencies: characterSheet.proficiencies,
    };
  }
}
