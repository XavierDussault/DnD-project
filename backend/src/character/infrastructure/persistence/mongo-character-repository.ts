import { Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { Character as CharacterModel } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import {
  BaseCharacterRepository,
  CharacterBaseData,
} from 'src/character/domain/base-character-repository';

@Injectable()
export class MongoCharacterRepository extends BaseCharacterRepository<CharacterModel> {
  constructor(private readonly prisma: PrismaService) {
    super();
  }
  async saveToDb(character: Character, baseData: CharacterBaseData) {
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
}
