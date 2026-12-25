import { Injectable } from '@nestjs/common';
import {
  BaseCharacterRepository,
  CharacterBaseData,
} from 'src/character/domain/base-character-repository';
import { Character } from 'src/character/domain/character';
import { PrismaService } from 'src/prisma/prisma.service';
import { Sights } from '~dtos/types/sights.type';
export interface CharacterModel {
  id: string;
  accountId: string;
  name: string;
  maxLevel: number;
  proficiencyBonus: number;
  xp: number;
  classes: Array<{ name: string; level: number; edition: number }>;
  background: { feature?: string | null; characteristics?: string | null };
  characteristics: {
    personality?: string | null;
    ideals?: string | null;
    bonds?: string | null;
    flaws?: string | null;
    alignment?: string | null;
    faith?: string | null;
    lifestyle?: string | null;
    hair?: string | null;
    skin?: string | null;
    eyes?: string | null;
    height?: string | null;
    weight?: string | null;
    age?: string | null;
    gender?: string | null;
  };
  notes: {
    organizations?: string | null;
    allies?: string | null;
    enemies?: string | null;
    backstory?: string | null;
    other?: string | null;
  };
  species?: { name: string; edition: number } | null;
  preferences: {
    advancementType: string;
    hitPointType: string;
    encumbranceType: string;
    coinWeight: boolean;
  };
  healthPoints: {
    rolledHp: number;
    hpModifier?: number | null;
    overrideHp?: number | null;
  };
  choices: {
    classSelection: Array<{ id: string; value: string; level?: number }>;
    background: Array<{ id: string; value: string; level?: number }>;
    species: Array<{ id: string; value: string; level?: number }>;
    abilityScores: Array<{ id: string; value: string; level?: number }>;
    equipment: Array<{ id: string; value: string; level?: number }>;
  };
  proficiencies: {
    armor: string[];
    weapons: string[];
    tools: string[];
    skills: string[];
    savingThrows: string[];
    languages: string[];
  };
  spells: Array<{ name: string; edition: number; className: string }>;
  spellbook: Array<{ name: string; edition: number }>;
  abilityGenerationMethod?: string | null;
  abilityScores: Record<
    string,
    {
      baseScore: number | null;
      bonus: number;
      scoreModifier: number | null;
      overrideScore: number | null;
    }
  >;
  sight: Sights;
  speed: Record<string, number>;
  size?: string | null;
  conditionAdvantage: string[];
  conditionImmunity: string[];
  damageResistance: string[];
  damageImmunity: string[];
  diceGroups: Array<{ id: string; rolls: Array<{ dice: number[] }> }>;
  actionUsages: Array<{
    trackingId: string;
    chargeUsed: number;
    recharge: string;
  }>;
  spellSlotUsages: Array<{
    poolType: string;
    spellLevel: number;
    slotsUsed: number;
    recharge: string;
  }>;
  hitDiceUsed: Array<{ className: string; count: number }>;
  inventoryId: string;
}

@Injectable()
export class MongoCharacterRepository extends BaseCharacterRepository<CharacterModel> {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async saveToDb(character: Character, baseData: CharacterBaseData) {
    try {
      return await this.prisma.character.upsert({
        where: { id: character.id },
        update: baseData,
        create: {
          id: character.id,
          accountId: character.accountId,
          ...baseData,
        },
      });
    } catch (error) {
      throw new Error('Failed to save character in database', {
        cause: error,
      });
    }
  }

  async findManyFromDbByAccountId(accountId: string) {
    return this.prisma.character.findMany({ where: { accountId } });
  }

  async findOneFromDbById(id: string) {
    return this.prisma.character.findUnique({ where: { id } });
  }

  async deleteFromDbById(characterId: string) {
    await this.prisma.character.delete({
      where: { id: characterId },
    });
  }
}
