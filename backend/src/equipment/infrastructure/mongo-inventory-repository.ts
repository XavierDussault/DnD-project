import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Inventory } from '~dtos/dto/inventory';
import {
  BaseInventoryRepository,
  InventoryBaseData,
  InventoryDbModel,
} from '../domain/base-inventory-repository';

@Injectable()
export class MongoInventoryRepository extends BaseInventoryRepository<InventoryDbModel> {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async saveToDb(
    inventory: Inventory,
    baseData: InventoryBaseData,
  ): Promise<InventoryDbModel> {
    try {
      const saved = await this.prisma.inventory.upsert({
        where: { id: inventory.id },
        update: baseData,
        create: {
          id: inventory.id,
          ...baseData,
        },
      });

      return saved as InventoryDbModel;
    } catch (error) {
      throw new Error('Failed to save inventory in database', {
        cause: error,
      });
    }
  }

  async findOneFromDbById(id: string): Promise<InventoryDbModel | null> {
    const result = await this.prisma.inventory.findUnique({
      where: { id },
    });

    return result as InventoryDbModel | null;
  }

  async deleteFromDbById(id: string): Promise<void> {
    await this.prisma.inventory.delete({ where: { id } });
  }
}
