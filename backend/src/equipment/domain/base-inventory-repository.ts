import { Inventory } from '~dtos/dto/inventory';
import { BuffName } from '~dtos/enums/buff-name';
import { MoneyType } from '~dtos/enums/money-type';
import { InventoryNotFoundException } from './exceptions/inventory-not-found-exception';
import { InventoryRepository } from './inventory-repository';

type InventoryDbContentItem = {
  id: string;
  name: string;
  buff: string | null;
  quantity: number;
  isEquipped: boolean;
  isAttuned: boolean;
  chargeUsed: number | null;
  isContainer: boolean;
};

type InventoryDbItem = {
  id: string;
  name: string;
  buff: string | null;
  quantity: number;
  isEquipped: boolean;
  isAttuned: boolean;
  chargeUsed: number | null;
  isContainer: boolean;
  content: InventoryDbContentItem[] | null;
};

export type InventoryDbModel = {
  id: string;
  characterId?: string | null;
  currency: {
    CP: number;
    SP: number;
    EP: number;
    GP: number;
    PP: number;
  };
  items: InventoryDbItem[];
  possessions: string | null;
};

export type InventoryBaseData = Omit<InventoryDbModel, 'id'>;

export abstract class BaseInventoryRepository<TDbModel extends InventoryDbModel>
  implements InventoryRepository
{
  abstract saveToDb(
    inventory: Inventory,
    baseData: InventoryBaseData,
  ): Promise<TDbModel>;
  abstract findOneFromDbById(id: string): Promise<TDbModel | null>;
  abstract deleteFromDbById(id: string): Promise<void>;

  async save(inventory: Inventory): Promise<Inventory> {
    const baseData = this.mapInventoryToDbData(inventory);
    const saved = await this.saveToDb(inventory, baseData);
    return this.mapToInventory(saved);
  }

  async findById(inventoryId: string): Promise<Inventory> {
    const result = await this.findOneFromDbById(inventoryId);
    if (!result) {
      throw new InventoryNotFoundException();
    }

    return this.mapToInventory(result);
  }

  async deleteById(inventoryId: string): Promise<void> {
    await this.deleteFromDbById(inventoryId);
  }

  protected mapInventoryToDbData(inventory: Inventory): InventoryBaseData {
    return {
      characterId: inventory.characterId ?? null,
      currency: {
        CP: inventory.currency[MoneyType.COPPER] ?? 0,
        SP: inventory.currency[MoneyType.SILVER] ?? 0,
        EP: inventory.currency[MoneyType.ELECTRUM] ?? 0,
        GP: inventory.currency[MoneyType.GOLD] ?? 0,
        PP: inventory.currency[MoneyType.PLATINUM] ?? 0,
      },
      possessions: inventory.possessions ?? null,
      items: inventory.items.map((item) => ({
        id: item.id,
        name: item.name,
        buff: item.buff ?? null,
        quantity: item.quantity,
        isEquipped: item.isEquipped,
        isAttuned: item.isAttuned,
        chargeUsed: item.chargeUsed ?? null,
        isContainer: item.isContainer,
        content: (item.content ?? []).map((contentItem) => ({
          id: contentItem.id,
          name: contentItem.name,
          buff: contentItem.buff ?? null,
          quantity: contentItem.quantity,
          isEquipped: contentItem.isEquipped,
          isAttuned: contentItem.isAttuned,
          chargeUsed: contentItem.chargeUsed ?? null,
          isContainer: false,
        })),
      })),
    };
  }

  protected mapToInventory(result: InventoryDbModel): Inventory {
    return {
      id: result.id,
      characterId: result.characterId ?? undefined,
      currency: {
        [MoneyType.COPPER]: result.currency.CP,
        [MoneyType.SILVER]: result.currency.SP,
        [MoneyType.ELECTRUM]: result.currency.EP,
        [MoneyType.GOLD]: result.currency.GP,
        [MoneyType.PLATINUM]: result.currency.PP,
      },
      items: result.items.map((item) => {
        return {
          id: item.id,
          name: item.name,
          buff: (item.buff as BuffName | null) ?? undefined,
          quantity: item.quantity,
          isEquipped: item.isEquipped,
          isAttuned: item.isAttuned,
          chargeUsed: item.chargeUsed ?? undefined,
          isContainer: item.isContainer,
          content:
            item.content !== null
              ? item.content.map((contentItem) => ({
                  id: contentItem.id,
                  name: contentItem.name,
                  buff: (contentItem.buff as BuffName | null) ?? undefined,
                  quantity: contentItem.quantity,
                  isEquipped: contentItem.isEquipped,
                  isAttuned: contentItem.isAttuned,
                  chargeUsed: contentItem.chargeUsed ?? null,
                  isContainer: false,
                }))
              : null,
        };
      }),
      possessions: result.possessions ?? undefined,
    };
  }
}
