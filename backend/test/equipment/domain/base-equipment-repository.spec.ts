import {
  BaseInventoryRepository,
  InventoryBaseData,
  InventoryDbModel,
} from 'src/equipment/domain/base-inventory-repository';
import { InventoryNotFoundException } from 'src/equipment/domain/exceptions/inventory-not-found-exception';
import { Inventory } from '~dtos/dto/inventory';
import { BuffName } from '~dtos/enums/buff-name';
import { MoneyType } from '~dtos/enums/money-type';

class TestInventoryRepository extends BaseInventoryRepository<InventoryDbModel> {
  saveToDb = jest.fn();
  findOneFromDbById = jest.fn();
  deleteFromDbById = jest.fn();
}

describe('BaseInventoryRepository', () => {
  let repository: TestInventoryRepository;

  // Représente une ligne brute telle qu'elle reviendrait de la base de données
  const rawDbInventory: InventoryDbModel = {
    id: 'inventory-1',
    characterId: 'char-1',
    currency: {
      CP: 10,
      SP: 20,
      EP: 30,
      GP: 40,
      PP: 50,
    },
    items: [
      {
        id: 'item-1',
        name: 'Backpack',
        buff: null,
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
        chargeUsed: null,
        isContainer: true,
        content: [
          {
            id: 'content-1',
            name: 'Torch',
            buff: BuffName.ADAMANTINE,
            quantity: 3,
            isEquipped: false,
            isAttuned: false,
            chargeUsed: 2,
            isContainer: false,
          },
        ],
      },
      {
        id: 'item-2',
        name: 'Potion',
        buff: BuffName.ADAMANTINE,
        quantity: 2,
        isEquipped: false,
        isAttuned: false,
        chargeUsed: 1,
        content: [],
        isContainer: false,
      },
    ],
    possessions: 'A small wooden house key',
  };

  const expectedInventory: Inventory = {
    id: 'inventory-1',
    characterId: 'char-1',
    currency: {
      [MoneyType.COPPER]: 10,
      [MoneyType.SILVER]: 20,
      [MoneyType.ELECTRUM]: 30,
      [MoneyType.GOLD]: 40,
      [MoneyType.PLATINUM]: 50,
    },
    items: [
      {
        id: 'item-1',
        name: 'Backpack',
        buff: undefined,
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
        chargeUsed: undefined,
        isContainer: true,
        content: [
          {
            id: 'content-1',
            name: 'Torch',
            buff: BuffName.ADAMANTINE,
            quantity: 3,
            isEquipped: false,
            isAttuned: false,
            chargeUsed: 2,
            isContainer: false,
          },
        ],
      },
      {
        id: 'item-2',
        name: 'Potion',
        buff: BuffName.ADAMANTINE,
        quantity: 2,
        isEquipped: false,
        isAttuned: false,
        chargeUsed: 1,
        content: [],
        isContainer: false,
      },
    ],
    possessions: 'A small wooden house key',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    repository = new TestInventoryRepository();
  });

  describe('save', () => {
    it('should map the inventory to db data, persist it, then return the mapped saved inventory', async () => {
      repository.saveToDb.mockResolvedValue(rawDbInventory);

      const result = await repository.save(expectedInventory);

      expect(repository.saveToDb).toHaveBeenCalledWith(
        expectedInventory,
        expect.objectContaining<Partial<InventoryBaseData>>({
          characterId: 'char-1',
          currency: {
            CP: 10,
            SP: 20,
            EP: 30,
            GP: 40,
            PP: 50,
          },
          possessions: 'A small wooden house key',
          items: [
            {
              id: 'item-1',
              name: 'Backpack',
              buff: null,
              quantity: 1,
              isEquipped: true,
              isAttuned: false,
              chargeUsed: null,
              isContainer: true,
              content: [
                {
                  id: 'content-1',
                  name: 'Torch',
                  buff: BuffName.ADAMANTINE,
                  quantity: 3,
                  isEquipped: false,
                  isAttuned: false,
                  chargeUsed: 2,
                  isContainer: false,
                },
              ],
            },
            {
              id: 'item-2',
              name: 'Potion',
              buff: BuffName.ADAMANTINE,
              quantity: 2,
              isEquipped: false,
              isAttuned: false,
              chargeUsed: 1,
              content: [],
              isContainer: false,
            },
          ],
        }),
      );

      expect(result).toEqual(expectedInventory);
    });

    it('should map undefined optional values to null when saving', async () => {
      const inventoryWithoutOptionalValues: Inventory = {
        id: 'inventory-1',
        characterId: undefined,
        currency: {
          [MoneyType.COPPER]: 10,
          [MoneyType.SILVER]: 20,
          [MoneyType.ELECTRUM]: 30,
          [MoneyType.GOLD]: 40,
          [MoneyType.PLATINUM]: 50,
        },
        items: [
          {
            id: 'item-1',
            name: 'Backpack',
            buff: undefined,
            quantity: 1,
            isEquipped: false,
            isAttuned: false,
            chargeUsed: undefined,
            isContainer: true,
            content: [
              {
                id: 'content-1',
                name: 'Torch',
                buff: undefined,
                quantity: 1,
                isEquipped: false,
                isAttuned: false,
                chargeUsed: undefined,
                isContainer: false,
              },
            ],
          },
        ],
        possessions: undefined,
      };

      repository.saveToDb.mockResolvedValue(rawDbInventory);

      await repository.save(inventoryWithoutOptionalValues);

      expect(repository.saveToDb).toHaveBeenCalledWith(
        inventoryWithoutOptionalValues,
        expect.objectContaining({
          characterId: null,
          currency: {
            [MoneyType.COPPER]: 10,
            [MoneyType.SILVER]: 20,
            [MoneyType.ELECTRUM]: 30,
            [MoneyType.GOLD]: 40,
            [MoneyType.PLATINUM]: 50,
          },
          possessions: null,
          items: [
            {
              id: 'item-1',
              name: 'Backpack',
              buff: null,
              quantity: 1,
              isEquipped: false,
              isAttuned: false,
              chargeUsed: null,
              isContainer: true,
              content: [
                {
                  id: 'content-1',
                  name: 'Torch',
                  buff: null,
                  quantity: 1,
                  isEquipped: false,
                  isAttuned: false,
                  chargeUsed: null,
                  isContainer: false,
                },
              ],
            },
          ],
        }),
      );
    });

    it('should default missing currency values to zero when saving', async () => {
      const inventoryWithPartialCurrency = {
        ...expectedInventory,
        currency: {
          [MoneyType.GOLD]: 100,
        },
      } as Inventory;

      repository.saveToDb.mockResolvedValue(rawDbInventory);

      await repository.save(inventoryWithPartialCurrency);

      expect(repository.saveToDb).toHaveBeenCalledWith(
        inventoryWithPartialCurrency,
        expect.objectContaining({
          currency: {
            CP: 0,
            SP: 0,
            EP: 0,
            GP: 100,
            PP: 0,
          },
        }),
      );
    });
  });

  describe('findById', () => {
    it('should return the mapped inventory when found', async () => {
      repository.findOneFromDbById.mockResolvedValue(rawDbInventory);

      const result = await repository.findById('inventory-1');

      expect(repository.findOneFromDbById).toHaveBeenCalledWith('inventory-1');
      expect(result).toEqual(expectedInventory);
    });

    it('should throw InventoryNotFoundException when no inventory is found', async () => {
      repository.findOneFromDbById.mockResolvedValue(null);

      await expect(repository.findById('unknown-id')).rejects.toThrow(
        InventoryNotFoundException,
      );
    });

    it('should map null characterId to undefined', async () => {
      repository.findOneFromDbById.mockResolvedValue({
        ...rawDbInventory,
        characterId: null,
      });

      const result = await repository.findById('inventory-1');

      expect(result.characterId).toBeUndefined();
    });

    it('should map null possessions to undefined', async () => {
      repository.findOneFromDbById.mockResolvedValue({
        ...rawDbInventory,
        possessions: null,
      });

      const result = await repository.findById('inventory-1');

      expect(result.possessions).toBeUndefined();
    });

    it('should map null item optional values to undefined', async () => {
      repository.findOneFromDbById.mockResolvedValue({
        ...rawDbInventory,
        items: [
          {
            id: 'item-1',
            name: 'Backpack',
            buff: null,
            quantity: 1,
            isEquipped: false,
            chargeUsed: null,
            content: [],
          },
        ],
      });

      const result = await repository.findById('inventory-1');

      expect(result.items).toEqual([
        {
          id: 'item-1',
          name: 'Backpack',
          buff: undefined,
          quantity: 1,
          isEquipped: false,
          chargeUsed: undefined,
          content: [],
        },
      ]);
    });

    it('should map nested content items', async () => {
      repository.findOneFromDbById.mockResolvedValue({
        ...rawDbInventory,
        items: [
          {
            ...rawDbInventory.items[0],
            content: [
              {
                id: 'content-1',
                name: 'Torch',
                buff: BuffName.ADAMANTINE,
                quantity: 3,
                isEquipped: true,
                chargeUsed: 2,
                isAttuned: undefined,
                isContainer: false,
              },
            ],
          },
        ],
      });

      const result = await repository.findById('inventory-1');

      expect(result.items[0].content).toEqual([
        {
          id: 'content-1',
          name: 'Torch',
          buff: BuffName.ADAMANTINE,
          quantity: 3,
          isEquipped: true,
          chargeUsed: 2,
          isAttuned: undefined,
          isContainer: false,
        },
      ]);
    });
  });

  describe('deleteById', () => {
    it('should delegate deletion to deleteFromDbById', async () => {
      await repository.deleteById('inventory-1');

      expect(repository.deleteFromDbById).toHaveBeenCalledWith('inventory-1');
    });
  });
});
