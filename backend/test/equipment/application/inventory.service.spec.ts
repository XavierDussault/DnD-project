import { Test } from '@nestjs/testing';
import { randomUUID } from 'node:crypto';
import { AccountRepository } from 'src/account/domain/account-repository';
import { AccountNotFoundException } from 'src/account/domain/exceptions/account-not-found-exception';
import { Character } from 'src/character/domain/character';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { EquipmentItemAssembler } from 'src/equipment/application/assemblers/equipment-item.assembler';
import { InventoryAssembler } from 'src/equipment/application/assemblers/inventory.assembler';
import { InventoryEquipRulesService } from 'src/equipment/application/inventory-equip-rules.service';
import { InventoryService } from 'src/equipment/application/inventory.service';
import { CannotUpdateItemException } from 'src/equipment/domain/exceptions/cannot-update-item-exception';
import { InventoryNotFoundException } from 'src/equipment/domain/exceptions/inventory-not-found-exception';
import { NeedQuantityToAddException } from 'src/equipment/domain/exceptions/need-quantity-to-add-exception';
import { TooManyAttunedItemsException } from 'src/equipment/domain/exceptions/too-many-attuned-items-exception';
import { InventoryRepository } from 'src/equipment/domain/inventory-repository';
import { createAccountFixture } from 'test/account/domain/account.fixture';
import { composeMockers, overrideDb } from 'test/module-fixtures';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { MoneyType } from '~dtos/enums/money-type';
import {
  findReferenceEquipment,
  getReferenceEquipment,
} from '~dtos/utils/equipmentUtils';
import { createInventoryFixture } from '../domain/inventory.fixture';

jest.mock('node:crypto', () => ({
  randomUUID: jest.fn(),
}));

jest.mock('~dtos/utils/equipmentUtils', () => ({
  findReferenceEquipment: jest.fn(),
  getReferenceEquipment: jest.fn(),
}));

describe('InventoryService', () => {
  const USER_ID = 'user-id';

  let inventoryService: InventoryService;
  let inventoryEquipRulesService: jest.Mocked<InventoryEquipRulesService>;
  let inventoryRepository: jest.Mocked<InventoryRepository>;
  let accountRepository: jest.Mocked<AccountRepository>;
  let characterRepository: jest.Mocked<CharacterRepository>;

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      providers: [
        InventoryService,
        InventoryAssembler,
        EquipmentItemAssembler,
        {
          provide: InventoryEquipRulesService,
          useValue: { normalizeEquippedItems: jest.fn() },
        },
      ],
    });

    moduleSetup.useMocker(composeMockers(overrideDb(moduleSetup)));

    const module = await moduleSetup.compile();

    inventoryService = module.get<InventoryService>(InventoryService);
    inventoryEquipRulesService = module.get(InventoryEquipRulesService);
    inventoryRepository = module.get(InventoryRepository);
    accountRepository = module.get(AccountRepository);
    characterRepository = module.get(CharacterRepository);

    accountRepository.findByUserId.mockResolvedValue(createAccountFixture());
    characterRepository.findByAccountId.mockResolvedValue([
      { id: 'character-id' } as Character,
    ]);
    inventoryRepository.save.mockImplementation(async (inventory) => inventory);

    (randomUUID as jest.Mock).mockReturnValue('generated-item-id');
    (findReferenceEquipment as jest.Mock).mockReturnValue(null);
    (getReferenceEquipment as jest.Mock).mockReturnValue({ isContainer: true });
  });

  describe('findInventory', () => {
    it('should return inventory dto when user has access', async () => {
      const inventory = createInventoryFixture();
      inventoryRepository.findById.mockResolvedValue(inventory);

      const result = await inventoryService.findInventory(
        USER_ID,
        inventory.id,
      );

      expect(result.id).toBe(inventory.id);
      expect(result.currency).toEqual(inventory.currency);
    });

    it('should throw AccountNotFoundException when account does not exist', async () => {
      accountRepository.findByUserId.mockResolvedValue(null);

      await expect(
        inventoryService.findInventory(USER_ID, 'inventory-id'),
      ).rejects.toThrow(AccountNotFoundException);
    });

    it('should throw InventoryNotFoundException when inventory does not exist', async () => {
      inventoryRepository.findById.mockResolvedValue(null);

      await expect(
        inventoryService.findInventory(USER_ID, 'inventory-id'),
      ).rejects.toThrow(InventoryNotFoundException);
    });

    it('should throw InventoryNotFoundException when user has no character access', async () => {
      const inventory = createInventoryFixture();
      inventory.characterId = 'another-character-id';
      inventoryRepository.findById.mockResolvedValue(inventory);

      await expect(
        inventoryService.findInventory(USER_ID, inventory.id),
      ).rejects.toThrow(InventoryNotFoundException);
    });
  });

  describe('createInventory', () => {
    it('should create an inventory linked to character with default currency', async () => {
      const result = await inventoryService.createInventory('character-id');

      expect(inventoryRepository.save).toHaveBeenCalledWith({
        id: 'character-id',
        characterId: 'character-id',
        currency: {
          [MoneyType.COPPER]: 0,
          [MoneyType.SILVER]: 0,
          [MoneyType.ELECTRUM]: 0,
          [MoneyType.GOLD]: 0,
          [MoneyType.PLATINUM]: 0,
        },
        items: [],
      });
      expect(result.characterId).toBe('character-id');
    });
  });

  describe('addItem', () => {
    it('should add an item and save inventory', async () => {
      const inventory = createInventoryFixture();
      inventoryRepository.findById.mockResolvedValue(inventory);

      const result = await inventoryService.addItem(USER_ID, inventory.id, {
        inventoryId: inventory.id,
        name: 'Rope',
        hasUses: false,
        isContainer: false,
        quantity: 2,
      });

      expect(inventoryRepository.save).toHaveBeenCalled();
      expect(result.items).toHaveLength(1);
      expect(result.items[0]).toMatchObject({
        id: 'generated-item-id',
        name: 'Rope',
        quantity: 2,
        isEquipped: false,
      });
    });

    it('should throw NeedQuantityToAddException when quantity is missing', async () => {
      const inventory = createInventoryFixture();
      inventoryRepository.findById.mockResolvedValue(inventory);

      await expect(
        inventoryService.addItem(USER_ID, inventory.id, {
          inventoryId: inventory.id,
          name: 'Rope',
          quantity: 0,
          hasUses: false,
          isContainer: false,
        }),
      ).rejects.toThrow(NeedQuantityToAddException);

      expect(inventoryRepository.save).not.toHaveBeenCalled();
    });

    it('should add pack content items instead of adding the pack itself', async () => {
      const inventory = createInventoryFixture();
      inventoryRepository.findById.mockResolvedValue(inventory);

      (findReferenceEquipment as jest.Mock).mockImplementation((name) => {
        if (name === "Explorer's Pack") {
          return {
            equipmentType: EquipmentType.EQUIPMENT_PACK,
            items: [
              { equipmentName: 'Torch', quantity: 10 },
              { equipmentName: 'Rope', quantity: 1 },
            ],
          };
        }

        if (name === 'Torch') {
          return {
            uses: null,
            isContainer: false,
            buff: null,
          };
        }

        if (name === 'Rope') {
          return {
            uses: null,
            isContainer: false,
            buff: null,
          };
        }

        return null;
      });

      const result = await inventoryService.addItem(USER_ID, inventory.id, {
        inventoryId: inventory.id,
        name: "Explorer's Pack",
        hasUses: false,
        isContainer: false,
        quantity: 1,
      });

      expect(inventoryRepository.save).toHaveBeenCalled();
      expect(result.items).toHaveLength(2);
      expect(result.items).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            name: 'Torch',
            quantity: 10,
            isEquipped: false,
          }),
          expect.objectContaining({
            name: 'Rope',
            quantity: 1,
            isEquipped: false,
          }),
        ]),
      );
      expect(result.items.some((item) => item.name === "Explorer's Pack")).toBe(
        false,
      );
    });
  });

  describe('deleteItem', () => {
    it('should remove root item when reference item is a container', async () => {
      const inventory = createInventoryFixture();
      inventory.items = [
        {
          id: 'container-id',
          name: 'Backpack',
          quantity: 1,
          isEquipped: false,
          isAttuned: false,
          isContainer: true,
          content: [
            {
              id: 'generated-item-id',
              name: 'Rope',
              quantity: 2,
              isEquipped: false,
              isAttuned: false,
              isContainer: false,
            },
          ],
        },
      ];
      inventoryRepository.findById.mockResolvedValue(inventory);
      (getReferenceEquipment as jest.Mock).mockReturnValue({
        isContainer: true,
      });

      const result = await inventoryService.deleteItem(
        USER_ID,
        inventory.id,
        'container-id',
      );

      expect(result.items.flat()).toHaveLength(0);
    });

    it('should remove nested item from parent container when item is not a container', async () => {
      const inventory = createInventoryFixture();
      inventory.items = [
        {
          id: 'parent-id',
          name: 'Chest',
          quantity: 1,
          isEquipped: false,
          isAttuned: false,
          isContainer: true,
          content: [
            {
              id: 'child-id',
              name: 'Gem',
              quantity: 1,
              isEquipped: false,
              isAttuned: false,
              isContainer: false,
            },
            {
              id: 'generated-item-id',
              name: 'Rope',
              quantity: 2,
              isEquipped: false,
              isAttuned: false,
              isContainer: false,
            },
          ],
        },
      ];
      inventoryRepository.findById.mockResolvedValue(inventory);
      (getReferenceEquipment as jest.Mock).mockReturnValue({
        isContainer: false,
      });

      const result = await inventoryService.deleteItem(
        USER_ID,
        inventory.id,
        'child-id',
      );

      expect(result.items).toHaveLength(1);
      expect(result.items[0].content).toHaveLength(1);
    });
  });

  describe('updateInventoryItem', () => {
    it('should throw CannotUpdateItemException when target item does not exist', async () => {
      const inventory = createInventoryFixture();
      inventoryRepository.findById.mockResolvedValue(inventory);

      await expect(
        inventoryService.updateInventoryItem(USER_ID, inventory.id, {
          inventoryId: inventory.id,
          itemId: 'missing-id',
        }),
      ).rejects.toThrow(CannotUpdateItemException);
    });

    it('should update quantity, equipped and chargeUsed', async () => {
      const inventory = createInventoryFixture();
      inventory.items = [
        {
          id: 'item-id',
          name: 'Torch',
          quantity: 2,
          isEquipped: false,
          isAttuned: false,
          chargeUsed: 0,
          isContainer: false,
        },
      ];
      inventoryRepository.findById.mockResolvedValue(inventory);

      const result = await inventoryService.updateInventoryItem(
        USER_ID,
        inventory.id,
        {
          inventoryId: inventory.id,
          itemId: 'item-id',
          quantity: 2,
          isEquipped: true,
          chargeUsed: 1,
        },
      );

      expect(result.items[0]).toMatchObject({
        id: 'item-id',
        quantity: 2,
        isEquipped: true,
        chargeUsed: 1,
      });
    });

    it('should count the attuned items inside containers', async () => {
      const createItem = (id: string, isAttuned: boolean) => ({
        id,
        name: 'Ring of Protection',
        quantity: 1,
        isEquipped: false,
        isAttuned,
        isContainer: false,
      });
      const inventory = createInventoryFixture();
      inventory.items = [
        createItem('new-item', false),
        createItem('first', true),
        {
          ...createItem('bag', false),
          isContainer: true,
          content: [createItem('second', true), createItem('third', true)],
        },
      ];
      inventoryRepository.findById.mockResolvedValue(inventory);

      await expect(
        inventoryService.updateInventoryItem(USER_ID, inventory.id, {
          inventoryId: inventory.id,
          itemId: 'new-item',
          isAttuned: true,
        }),
      ).rejects.toThrow(TooManyAttunedItemsException);
    });

    it('should move item to a new parent container when newParentId is provided', async () => {
      const item = {
        id: 'item-id',
        name: 'Potion',
        quantity: 1,
        isEquipped: false,
        isAttuned: false,
        isContainer: false,
      };
      const parent = {
        id: 'new-parent-id',
        name: 'Bag',
        quantity: 1,
        isEquipped: false,
        isAttuned: false,
        content: [],
        isContainer: true,
      };

      const inventory = createInventoryFixture();
      inventory.items = [item, parent];
      inventoryRepository.findById.mockResolvedValue(inventory);

      await inventoryService.updateInventoryItem(USER_ID, inventory.id, {
        inventoryId: inventory.id,
        itemId: 'item-id',
        newParentId: 'new-parent-id',
      });

      expect(parent.content).toHaveLength(1);
      expect(parent.content[0].id).toBe('item-id');
    });

    it('should move item to top-level inventory when newParentId equals inventoryId', async () => {
      const item = {
        id: 'item-id',
        name: 'Pendant',
        quantity: 1,
        isEquipped: false,
        isAttuned: false,
        isContainer: false,
      };
      const parent = {
        id: 'old-parent-id',
        name: 'Pouch',
        quantity: 1,
        isEquipped: false,
        isAttuned: false,
        content: [item],
        isContainer: true,
      };

      const inventory = createInventoryFixture();
      inventory.items = [parent];
      inventoryRepository.findById.mockResolvedValue(inventory);

      const result = await inventoryService.updateInventoryItem(
        USER_ID,
        inventory.id,
        {
          inventoryId: inventory.id,
          itemId: 'item-id',
          newParentId: inventory.id,
        },
      );

      expect(result.items.some((i) => i.id === 'item-id')).toBe(true);
      expect(parent.content).toHaveLength(0);
    });

    it('should throw CannotUpdateItemException when new parent is invalid', async () => {
      const inventory = createInventoryFixture();
      inventory.items = [
        {
          id: 'item-id',
          name: 'Potion',
          quantity: 1,
          isEquipped: false,
          isAttuned: false,
          isContainer: false,
        },
      ];
      inventoryRepository.findById.mockResolvedValue(inventory);

      await expect(
        inventoryService.updateInventoryItem(USER_ID, inventory.id, {
          inventoryId: inventory.id,
          itemId: 'item-id',
          newParentId: 'unknown-parent',
        }),
      ).rejects.toThrow(CannotUpdateItemException);
    });
  });

  describe('updateInventoryCurrencies', () => {
    it('should apply only negative changes and ignore positive deltas', async () => {
      const inventory = createInventoryFixture();
      inventoryRepository.findById.mockResolvedValue(inventory);

      const result = await inventoryService.updateInventoryCurrencies(
        USER_ID,
        inventory.id,
        {
          [MoneyType.GOLD]: 3,
          [MoneyType.SILVER]: -4,
        },
      );

      expect(result.currency[MoneyType.GOLD]).toBe(3);
      expect(result.currency[MoneyType.SILVER]).toBe(0);
    });
  });

  describe('updateInventoryPossessions', () => {
    it('should update possessions and persist inventory', async () => {
      const inventory = createInventoryFixture();
      inventoryRepository.findById.mockResolvedValue(inventory);

      const result = await inventoryService.updateInventoryPossessions(
        USER_ID,
        inventory.id,
        { possessions: 'new possessions' },
      );

      expect(inventoryRepository.save).toHaveBeenCalled();
      expect(result.possessions).toBe('new possessions');
    });
  });

  describe('addStartingEquipment', () => {
    it('should update currency and possessions, add all items and save once', async () => {
      const inventory = createInventoryFixture();
      inventoryRepository.findById.mockResolvedValue(inventory);

      const result = await inventoryService.addStartingEquipment(
        USER_ID,
        inventory.id,
        {
          gold: { [MoneyType.GOLD]: 12 },
          possessions: { possessions: 'holy symbol\nprayer book' },
          items: [
            {
              inventoryId: inventory.id,
              name: 'Mace',
              quantity: 1,
              hasUses: false,
              isContainer: false,
            },
            {
              inventoryId: inventory.id,
              name: 'Shield',
              quantity: 1,
              hasUses: false,
              isContainer: false,
            },
          ],
        },
      );

      expect(inventoryRepository.save).toHaveBeenCalledTimes(1);
      expect(result.currency[MoneyType.GOLD]).toBe(12);
      expect(result.possessions).toBe('holy symbol\nprayer book');
      expect(result.items).toHaveLength(2);
    });
  });

  describe('reconcileEquippedItems', () => {
    it('should throw InventoryNotFoundException when inventory does not exist', async () => {
      inventoryRepository.findById.mockResolvedValue(null);

      await expect(
        inventoryService.reconcileEquippedItems('missing-inventory-id'),
      ).rejects.toThrow(InventoryNotFoundException);
    });

    it('should not normalize or save when no item is equipped', async () => {
      const inventory = createInventoryFixture();
      inventory.items = [
        {
          id: 'item-1',
          name: 'Rope',
          quantity: 1,
          isEquipped: false,
          isAttuned: false,
          isContainer: false,
        },
      ];
      inventoryRepository.findById.mockResolvedValue(inventory);

      await inventoryService.reconcileEquippedItems(inventory.id);

      expect(
        inventoryEquipRulesService.normalizeEquippedItems,
      ).not.toHaveBeenCalled();
      expect(inventoryRepository.save).not.toHaveBeenCalled();
    });

    it('should normalize with equipped weapon as prioritized item and save inventory', async () => {
      const inventory = createInventoryFixture();
      const equippedArmor = {
        id: 'armor-1',
        name: 'Shield',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
        isContainer: false,
      };
      const equippedWeapon = {
        id: 'weapon-1',
        name: 'Longsword',
        quantity: 1,
        isEquipped: true,
        isAttuned: false,
        isContainer: false,
      };
      inventory.items = [equippedArmor, equippedWeapon];
      inventoryRepository.findById.mockResolvedValue(inventory);

      (getReferenceEquipment as jest.Mock).mockImplementation((item) => {
        if (item.name === 'Longsword') {
          return { equipmentType: EquipmentType.WEAPON };
        }
        if (item.name === 'Shield') {
          return { equipmentType: EquipmentType.ARMOR };
        }
        return { isContainer: false };
      });

      await inventoryService.reconcileEquippedItems(inventory.id);

      expect(
        inventoryEquipRulesService.normalizeEquippedItems,
      ).toHaveBeenCalledWith(inventory, equippedWeapon);
      expect(inventoryRepository.save).toHaveBeenCalledWith(inventory);
    });
  });
});
