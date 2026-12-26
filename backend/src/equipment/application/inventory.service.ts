import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { AccountRepository } from 'src/account/domain/account-repository';
import { AccountNotFoundException } from 'src/account/domain/exceptions/account-not-found-exception';
import { CharacterRepository } from 'src/character/domain/character-repository';
import {
  AllEquipmentNames,
  EquipmentPack,
} from '~dtos/constants/equipment/equipment';
import { EquipmentItem, Inventory } from '~dtos/dto/inventory';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { MoneyType } from '~dtos/enums/money-type';
import {
  findReferenceEquipment,
  getReferenceEquipment,
} from '~dtos/utils/equipmentUtils';
import { AddItemRequest } from '../api/requests/add-item-request';
import { AddStartingEquipmentRequest } from '../api/requests/add-starting-equipment-request';
import { UpdateCurrencyRequest } from '../api/requests/update-currency-request';
import { UpdateInventoryRequest } from '../api/requests/update-inventory-request';
import { UpdatePossessionsRequest } from '../api/requests/update-possessions-request';
import { CannotUpdateItemException } from '../domain/exceptions/cannot-update-item-exception';
import { InventoryNotFoundException } from '../domain/exceptions/inventory-not-found-exception';
import { NeedQuantityToAddException } from '../domain/exceptions/need-quantity-to-add-exception';
import { TooManyAttunedItemsException } from '../domain/exceptions/too-many-attuned-items-exception';
import { InventoryRepository } from '../domain/inventory-repository';
import { InventoryAssembler } from './assemblers/inventory.assembler';
import { InventoryEquipRulesService } from './inventory-equip-rules.service';

const MAX_ATTUNED_ITEMS = 3;

@Injectable()
export class InventoryService {
  constructor(
    private readonly inventoryAssembler: InventoryAssembler,
    @Inject(InventoryRepository)
    private readonly inventoryRepository: InventoryRepository,
    @Inject(AccountRepository)
    private readonly accountRepository: AccountRepository,
    @Inject(CharacterRepository)
    private readonly characterRepository: CharacterRepository,
    @Inject(InventoryEquipRulesService)
    private readonly inventoryEquipRulesService: InventoryEquipRulesService,
  ) {}

  async findInventory(uid: string, inventoryId: string) {
    const inventory = await this.getInventory(uid, inventoryId);
    return this.inventoryAssembler.toDto(inventory);
  }

  async createInventory(characterId: string): Promise<Inventory> {
    const id = characterId;

    return this.inventoryRepository.save({
      id,
      characterId,
      currency: {
        [MoneyType.COPPER]: 0,
        [MoneyType.SILVER]: 0,
        [MoneyType.ELECTRUM]: 0,
        [MoneyType.GOLD]: 0,
        [MoneyType.PLATINUM]: 0,
      },
      items: [],
    });
  }

  async deleteInventory(inventoryId: string): Promise<void> {
    return this.inventoryRepository.deleteById(inventoryId);
  }

  async addItem(uid: string, inventoryId: string, request: AddItemRequest) {
    return this.getAndUpdateInventory(uid, inventoryId, (inventory) => {
      this.applyAddItem(inventory, request);
    });
  }

  async deleteItem(uid: string, inventoryId: string, itemId: string) {
    return this.getAndUpdateInventory(uid, inventoryId, (inventory) => {
      const item = this.findItemInInventory(inventory, itemId);
      const referenceItem = getReferenceEquipment(item);

      if (referenceItem?.isContainer) {
        this.removeItemFromInventory(inventory, item.id);
      } else {
        this.removeItemFromContainer(inventory, item);
      }
    });
  }

  async updateInventoryItem(
    uid: string,
    inventoryId: string,
    request: UpdateInventoryRequest,
  ) {
    return this.getAndUpdateInventory(uid, inventoryId, async (inventory) => {
      const item = this.findItemInInventory(inventory, request.itemId);

      if (!item) {
        throw new CannotUpdateItemException();
      }

      item.quantity = request.quantity ?? item.quantity;
      if (request.isEquipped !== undefined) {
        item.isEquipped = request.isEquipped;
        if (request.isEquipped) {
          await this.inventoryEquipRulesService.normalizeEquippedItems(
            inventory,
            item,
          );
        }
      }
      if (request.isAttuned !== undefined) {
        if (
          request.isAttuned &&
          this.countOtherAttunedItems(inventory, item) >= MAX_ATTUNED_ITEMS
        ) {
          throw new TooManyAttunedItemsException();
        }
        item.isAttuned = request.isAttuned;
      }
      item.chargeUsed = request.chargeUsed ?? item.chargeUsed;

      if (request.newParentId) {
        if (request.newParentId === inventoryId) {
          this.removeItemFromContainer(inventory, item);
          inventory.items = [...inventory.items, item];
        } else {
          const newParent = inventory.items.find(
            (i) => i.id === request.newParentId,
          );
          if (!newParent?.content) {
            throw new CannotUpdateItemException();
          }
          this.removeItemFromContainer(inventory, item);
          newParent.content = [...newParent.content, item];
        }
      }
    });
  }

  async updateInventoryCurrencies(
    uid: string,
    inventoryId: string,
    request: UpdateCurrencyRequest,
  ) {
    return this.getAndUpdateInventory(uid, inventoryId, (inventory) => {
      this.applyCurrencyUpdate(inventory, request);
    });
  }

  async updateInventoryPossessions(
    uid: string,
    inventoryId: string,
    request: UpdatePossessionsRequest,
  ) {
    return this.getAndUpdateInventory(uid, inventoryId, (inventory) => {
      this.applyPossessionsUpdate(inventory, request);
    });
  }

  async addStartingEquipment(
    uid: string,
    inventoryId: string,
    request: AddStartingEquipmentRequest,
  ) {
    return this.getAndUpdateInventory(uid, inventoryId, (inventory) => {
      this.applyCurrencyUpdate(inventory, request.gold);
      this.applyPossessionsUpdate(inventory, request.possessions);
      request.items.forEach((item) => {
        this.applyAddItem(inventory, item);
      });
    });
  }

  async reconcileEquippedItems(inventoryId: string): Promise<void> {
    const inventory = await this.inventoryRepository.findById(inventoryId);
    if (!inventory) {
      throw new InventoryNotFoundException();
    }

    const allItems = inventory.items.flatMap((item) => [
      item,
      ...(item.content ?? []),
    ]);

    const prioritizedItem =
      allItems.find(
        (item) =>
          item.isEquipped &&
          getReferenceEquipment(item)?.equipmentType === EquipmentType.WEAPON,
      ) ?? allItems.find((item) => item.isEquipped);

    if (!prioritizedItem) {
      return;
    }

    await this.inventoryEquipRulesService.normalizeEquippedItems(
      inventory,
      prioritizedItem,
    );

    await this.inventoryRepository.save(inventory);
  }

  private async getAndUpdateInventory(
    uid: string,
    inventoryId: string,
    operation: (inventory: Inventory) => void | Promise<void>,
  ) {
    const inventory = await this.getInventory(uid, inventoryId);

    await operation(inventory);

    const updatedInventory = await this.inventoryRepository.save(inventory);

    return this.inventoryAssembler.toDto(updatedInventory);
  }

  private async getInventory(
    uid: string,
    inventoryId: string,
  ): Promise<Inventory> {
    const account = await this.accountRepository.findByUserId(uid);
    if (!account) {
      throw new AccountNotFoundException();
    }

    const inventory = await this.inventoryRepository.findById(inventoryId);
    if (!inventory) {
      throw new InventoryNotFoundException();
    }

    const accountCharacters =
      (await this.characterRepository.findByAccountId(account.id)) ?? [];

    const accountCharacterIds = new Set(accountCharacters.map(({ id }) => id));

    const hasAccess =
      inventory.characterId && accountCharacterIds.has(inventory.characterId);

    if (!hasAccess) {
      throw new InventoryNotFoundException();
    }

    return inventory;
  }

  private findItemInInventory(inventory: Inventory, itemId: string) {
    return this.getAllItems(inventory).find((i) => i.id === itemId);
  }

  private countOtherAttunedItems(inventory: Inventory, item: EquipmentItem) {
    return this.getAllItems(inventory).filter(
      ({ id, isAttuned }) => isAttuned && id !== item.id,
    ).length;
  }

  private getAllItems(inventory: Inventory): EquipmentItem[] {
    return inventory.items.flatMap((i) => [i, ...(i.content ?? [])]);
  }

  private removeItemFromContainer(inventory: Inventory, item: EquipmentItem) {
    const oldParent = inventory.items.find(
      (i) => i.content?.some((contentItem) => contentItem.id === item.id),
    );
    if (oldParent) {
      oldParent.content = oldParent.content?.filter(
        (contentItem) => contentItem.id !== item.id,
      );
    } else {
      this.removeItemFromInventory(inventory, item.id);
    }
  }

  private removeItemFromInventory(inventory: Inventory, itemId: string) {
    inventory.items = inventory.items.filter((i) => i.id !== itemId);
  }

  private applyAddItem(
    inventory: Inventory,
    request: AddItemRequest,
    targetItems: Inventory['items'] = inventory.items,
  ) {
    if (request.quantity === 0) {
      throw new NeedQuantityToAddException();
    }

    const equipment = findReferenceEquipment(request.name as AllEquipmentNames);

    if (
      equipment?.equipmentType === EquipmentType.EQUIPMENT_PACK &&
      'items' in equipment
    ) {
      this.applyAddEquipmentPack(
        inventory,
        request,
        equipment as EquipmentPack,
      );
      return;
    }

    this.createInventoryItem(targetItems, request);
  }

  private applyAddEquipmentPack(
    inventory: Inventory,
    request: AddItemRequest,
    pack: EquipmentPack,
  ) {
    const packItems = pack.items.map((packItem) => {
      const equipment = findReferenceEquipment(packItem.equipmentName);

      return {
        request: {
          ...request,
          name: packItem.equipmentName,
          quantity: packItem.quantity * request.quantity,
          hasUses: !!equipment?.uses,
          isContainer: !!equipment?.isContainer,
          buff: equipment?.buff,
        },
        isContainer: !!equipment?.isContainer,
      };
    });

    const containers = packItems.filter((item) => item.isContainer);
    const otherItems = packItems.filter((item) => !item.isContainer);

    // Ajouter les containers à la racine.
    const createdContainers = containers.map(({ request: itemRequest }) =>
      this.createInventoryItem(inventory.items, itemRequest),
    );

    const referenceContainers = createdContainers.map((c) =>
      findReferenceEquipment(c.name as AllEquipmentNames),
    );
    const largestContainerIndex = referenceContainers.reduce(
      (largestIndex, current, index) =>
        current.capacity > referenceContainers[largestIndex].capacity
          ? index
          : largestIndex,
      0,
    );

    const largestContainer = createdContainers[largestContainerIndex];

    const targetItems = largestContainer?.content ?? inventory.items;

    otherItems.forEach(({ request: itemRequest }) => {
      this.applyAddItem(inventory, itemRequest, targetItems);
    });
  }

  private createInventoryItem(
    targetItems: Inventory['items'],
    request: AddItemRequest,
  ) {
    const item = {
      id: randomUUID(),
      name: request.name,
      quantity: request.quantity,
      isEquipped: false,
      isAttuned: false,
      chargeUsed: request.hasUses ? 0 : undefined,
      buff: request.buff,
      isContainer: request.isContainer,
      content: request.isContainer ? [] : null,
    };

    targetItems.push(item);

    return item;
  }

  private applyCurrencyUpdate(
    inventory: Inventory,
    request: UpdateCurrencyRequest,
  ) {
    (Object.values(MoneyType) as MoneyType[]).forEach((moneyType) => {
      if (request[moneyType] !== undefined) {
        inventory.currency[moneyType] =
          request[moneyType] > 0
            ? request[moneyType]
            : Math.max(request[moneyType], 0);
      }
    });
  }

  private applyPossessionsUpdate(
    inventory: Inventory,
    request: UpdatePossessionsRequest,
  ) {
    inventory.possessions = request.possessions;
  }
}
