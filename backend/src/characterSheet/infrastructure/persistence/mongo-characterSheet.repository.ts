import { Injectable } from '@nestjs/common';
import {
  BaseCharacterSheetRepository,
  CharacterSheetBaseData,
} from 'src/characterSheet/domain/base-characterSheet.repository';
import { PrismaService } from 'src/prisma/prisma.service';
import {
  OverrideRange,
  OverrideScore,
  OverrideSpeed,
} from '~dtos/dto/character-sheet';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { DefenseType } from '~dtos/enums/defense-type';
import { SightType } from '~dtos/enums/sight-type';
import { SpeedType } from '~dtos/enums/speed-type';

type CharacterSheetModel = {
  id: string;
  characterId: string;
  heroicInspiration: boolean;
  hitPoints: {
    currentHP: number;
    temporaryHP: number;
    maxHpModifier?: number;
    deathSaves: { success: number; failure: number };
  };
  speeds: Record<SpeedType, OverrideSpeed> & {
    display: string;
  };
  initiative: { modifier?: number; abilityModifier?: string; notes?: string };
  armorClass: {
    currentAC: { score?: number; notes?: string };
    baseAC: { score?: number; notes?: string };
    magicBonuses: { score?: number; notes?: string };
    additionalBonus: { score?: number; notes?: string };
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

@Injectable()
export class MongoCharacterSheetRepository extends BaseCharacterSheetRepository<CharacterSheetModel> {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async saveToDb(
    data: CharacterSheetBaseData,
  ): Promise<CharacterSheetBaseData> {
    try {
      return await this.prisma.characterSheet.upsert({
        where: { id: data.id },
        update: {
          characterId: data.characterId,
          heroicInspiration: data.heroicInspiration,
          hitPoints: data.hitPoints,
          speeds: data.speeds,
          initiative: data.initiative,
          armorClass: data.armorClass,
          defenses: data.defenses,
          conditions: data.conditions,
          savingThrows: data.savingThrows,
          senses: data.senses,
          skills: data.skills,
          proficiencies: data.proficiencies,
        },
        create: data,
      });
    } catch (error) {
      throw new Error('Failed to save character sheet in database', {
        cause: error,
      });
    }
  }

  async findOneFromDbById(id: string): Promise<CharacterSheetBaseData> {
    return this.prisma.characterSheet.findUnique({
      where: { id },
    });
  }
}
