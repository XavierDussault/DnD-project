import { Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { Character as CharacterModel, ClassLevel } from '@prisma/client';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { PrismaService } from 'src/prisma/prisma.service';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { ClassName } from '~dtos/enums/class-name';
import { CharacterNotFoundExcption } from 'src/character/domain/exceptions/character-not-found-exception';

@Injectable()
export class MongoCharacterRepository implements CharacterRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(character: Character) {
    try {
      const savedValue = await this.prisma.character.upsert({
        where: { id: character.id },
        update: {
          name: character.name,
          preferences: character.preferences,
          classes: character.classes,
          xp: character.xp,
          healthPoints: character.healthPoints,
        },
        create: {
          id: character.id,
          name: character.name,
          xp: character.xp,
          classes: character.classes,
          species: character.species,
          accountId: character.accountId,
          preferences: character.preferences,
          healthPoints: character.healthPoints,
        },
      });
      return this.mapToCharacter(savedValue);
    } catch (cause) {
      throw Error('Failed to save character in database', {
        cause,
      });
    }
  }

  async findByAccountId(accountId: string): Promise<Character[]> {
    const characters = await this.prisma.character.findMany({
      where: { accountId },
    });

    return characters.map((character) => this.mapToCharacter(character));
  }

  async findById(characterId: string): Promise<Character> {
    const character = await this.prisma.character.findUnique({
      where: { id: characterId },
    });

    if (character === null) {
      throw new CharacterNotFoundExcption();
    }

    return this.mapToCharacter(character);
  }

  private mapToCharacter(character: CharacterModel): Character {
    return {
      ...character,
      classes: character.classes.map((classLevel) => ({
        name: ClassName[classLevel.name.toUpperCase()],
        level: classLevel.level,
      })),
      preferences: {
        advancementType:
          AdvancementType[character.preferences.advancementType.toUpperCase()],
        hitPointType:
          HitPointsManagement[character.preferences.hitPointType.toUpperCase()],
        encumbranceType:
          EncumbraceType[character.preferences.encumbranceType.toUpperCase()],
        coinWeight: character.preferences.coinWeight,
      },
    };
  }
}
