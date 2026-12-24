import { Inject, Injectable } from '@nestjs/common';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { Armor, Weapon } from '~dtos/constants/equipment/equipment';
import { EquipmentItem, Inventory } from '~dtos/dto/inventory';
import { ArmorType } from '~dtos/enums/armor-type';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { WeaponProperty } from '~dtos/enums/equipment/weapon-classification';
import { FeatName } from '~dtos/enums/feat-name';
import { getReferenceEquipment } from '~dtos/utils/equipmentUtils';

@Injectable()
export class InventoryEquipRulesService {
  constructor(
    @Inject(CharacterRepository)
    private readonly characterRepository: CharacterRepository,
  ) {}

  async normalizeEquippedItems(
    inventory: Inventory,
    prioritizedItem: EquipmentItem,
  ) {
    const allItems = inventory.items.flatMap((item) => [
      item,
      ...(item.content ?? []),
    ]);
    const itemById = new Map(allItems.map((item) => [item.id, item]));

    const armors = this.getEquippedByType(
      allItems,
      prioritizedItem,
      (item) => this.isArmor(item) && !this.isShield(item),
    );
    this.unequipAllExceptFirst(armors, itemById);

    const shields = this.getEquippedByType(allItems, prioritizedItem, (item) =>
      this.isShield(item),
    );
    this.unequipAllExceptFirst(shields, itemById);

    const activeShield = this.resolveActiveShield(
      shields,
      itemById,
      prioritizedItem,
    );

    const weapons = this.getEquippedByType(allItems, prioritizedItem, (item) =>
      this.isWeapon(item),
    );

    const hasDualWielderFeat = await this.characterHasFeat(
      inventory.characterId,
      FeatName.DUAL_WIELDER,
    );

    const selectedWeaponIds = this.selectWeaponIds(
      weapons,
      activeShield,
      hasDualWielderFeat,
    );
    this.applyWeaponSelection(weapons, itemById, selectedWeaponIds);
  }

  private getEquippedByType(
    allItems: EquipmentItem[],
    prioritizedItem: EquipmentItem,
    matcher: (item: EquipmentItem) => boolean,
  ) {
    const compareByPriority = (first: EquipmentItem, second: EquipmentItem) => {
      if (first.id === prioritizedItem.id) {
        return -1;
      }

      if (second.id === prioritizedItem.id) {
        return 1;
      }

      return 0;
    };

    return allItems
      .filter((item) => item.isEquipped && matcher(item))
      .sort(compareByPriority);
  }

  private isArmor(item: EquipmentItem) {
    return getReferenceEquipment(item)?.equipmentType === EquipmentType.ARMOR;
  }

  private isShield(item: EquipmentItem) {
    const reference = getReferenceEquipment(item);
    return (
      reference?.equipmentType === EquipmentType.ARMOR &&
      (reference as Armor).armorCategory?.armorType === ArmorType.SHIELDS
    );
  }

  private isWeapon(item: EquipmentItem) {
    return getReferenceEquipment(item)?.equipmentType === EquipmentType.WEAPON;
  }

  private hasWeaponProperty(item: EquipmentItem, property: WeaponProperty) {
    const reference = getReferenceEquipment(item);
    return (
      reference?.equipmentType === EquipmentType.WEAPON &&
      (reference as Weapon).properties?.includes(property)
    );
  }

  private unequipAllExceptFirst(
    items: EquipmentItem[],
    itemById: Map<string, EquipmentItem>,
  ) {
    items.slice(1).forEach((item) => {
      const target = itemById.get(item.id);
      if (target) {
        target.isEquipped = false;
      }
    });
  }

  private resolveActiveShield(
    shields: EquipmentItem[],
    itemById: Map<string, EquipmentItem>,
    prioritizedItem: EquipmentItem,
  ): EquipmentItem | null {
    const activeShield = shields[0] ?? null;
    if (!activeShield) {
      return null;
    }

    const shouldUnequipShieldForTwoHandedWeapon =
      prioritizedItem.isEquipped &&
      this.isWeapon(prioritizedItem) &&
      this.hasWeaponProperty(prioritizedItem, WeaponProperty.TWO_HANDED);

    if (!shouldUnequipShieldForTwoHandedWeapon) {
      return activeShield;
    }

    const shield = itemById.get(activeShield.id);
    if (shield) {
      shield.isEquipped = false;
    }

    return null;
  }

  private selectWeaponIds(
    weapons: EquipmentItem[],
    activeShield: EquipmentItem | null,
    hasDualWielderFeat: boolean,
  ) {
    const selectedWeaponIds = new Set<string>();

    const firstValidWeapon = weapons.find(
      (weapon) =>
        !(
          activeShield &&
          this.hasWeaponProperty(weapon, WeaponProperty.TWO_HANDED)
        ),
    );

    if (!firstValidWeapon) {
      return selectedWeaponIds;
    }

    selectedWeaponIds.add(firstValidWeapon.id);

    const canEquipSecondLightWeapon =
      !activeShield &&
      !this.hasWeaponProperty(firstValidWeapon, WeaponProperty.TWO_HANDED) &&
      (hasDualWielderFeat ||
        this.hasWeaponProperty(firstValidWeapon, WeaponProperty.LIGHT));

    if (!canEquipSecondLightWeapon) {
      return selectedWeaponIds;
    }

    const secondWeapon = weapons.find(
      (weapon) =>
        weapon.id !== firstValidWeapon.id &&
        (hasDualWielderFeat ||
          this.hasWeaponProperty(weapon, WeaponProperty.LIGHT)) &&
        !this.hasWeaponProperty(weapon, WeaponProperty.TWO_HANDED),
    );

    if (secondWeapon) {
      selectedWeaponIds.add(secondWeapon.id);
    }

    return selectedWeaponIds;
  }

  private applyWeaponSelection(
    weapons: EquipmentItem[],
    itemById: Map<string, EquipmentItem>,
    selectedWeaponIds: Set<string>,
  ) {
    weapons.forEach((weapon) => {
      const target = itemById.get(weapon.id);
      if (target) {
        target.isEquipped = selectedWeaponIds.has(weapon.id);
      }
    });
  }

  private async characterHasFeat(
    characterId: string | undefined,
    featName: FeatName,
  ) {
    if (!characterId) {
      return false;
    }

    const character = await this.characterRepository.findById(characterId);
    const allChoices = Object.values(character.choices ?? {}).flat();

    return (
      character.additionalFeats.includes(featName) ||
      allChoices.some((choice) => choice?.value === featName)
    );
  }
}
