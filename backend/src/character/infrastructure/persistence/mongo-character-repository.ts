import { Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { Character as CharacterModel } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import Spell from '~dtos/constants/spells/spell';
import { BaseCharacterRepository } from 'src/character/domain/base-character-repository';

@Injectable()
export class MongoCharacterRepository extends BaseCharacterRepository<CharacterModel> {
  constructor(private readonly prisma: PrismaService) {
    super();
  }
  async saveToDb(character: Character) {
    const baseData = this.mapCharacterToDbData(character);

    return this.prisma.character.upsert({
      where: { id: character.id },
      update: baseData,
      create: {
        id: character.id,
        accountId: character.accountId,
        ...baseData,
      },
    });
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

  private mapCharacterToDbData(character: Character) {
    return {
      name: character.name,
      preferences: character.preferences,
      classes: character.classes,
      background: character.background,
      characteristics: character.characteristics,
      notes: character.notes,
      species: character.species,
      maxLevel: character.maxLevel,
      proficiencyBonus: character.proficiencyBonus,
      xp: character.xp,
      healthPoints: character.healthPoints,
      choices: character.choices,
      proficiencies: {
        ...character.proficiencies,
        tools: character.proficiencies.tools.map((tool) => tool.name),
        skills: character.proficiencies.skills.map((skill) => skill.name),
        languages: character.proficiencies.languages.map((l) => l.name),
      },
      spells: character.spells.map((spell) =>
        this.mapSpellModelToDatabaseObject(spell),
      ),
      spellbook: character.spellbook.map((spell) =>
        this.mapSpellModelToDatabaseObject(spell),
      ),
      abilityGenerationMethod: character.abilityGenerationMethod,
      abilityScores: character.abilityScores,
      speed: character.speed,
      size: character.size,
      conditionAdvantage: character.conditionAdvantage,
      conditionImmunity: character.conditionImmunity,
      damageResistance: character.damageResistance,
      damageImmunity: character.damageImmunity,
      diceGroups: character.diceGroups,
      darkvision: character.darkvision,
    };
  }

  private mapSpellModelToDatabaseObject(spell: Spell) {
    return {
      name: spell.name,
      edition: spell.edition,
    };
  }
}
