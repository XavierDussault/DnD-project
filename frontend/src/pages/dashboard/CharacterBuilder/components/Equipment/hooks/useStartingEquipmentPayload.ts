import { useFormContext } from "@/hooks/useFormContext";
import { Background } from "~dtos/constants/background/background";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import StartingEquipmentItem from "~dtos/constants/equipment/starting-equipment";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { AddItemRequest } from "~dtos/requests/equipment/add-item-request";
import { AddStartingEquipmentRequest } from "~dtos/requests/equipment/add-starting-equipment-request";
import { findReferenceEquipment } from "~dtos/utils/equipmentUtils";
import {
  buildBackgroundStartingEquipmentItemKey,
  buildClassStartingEquipmentItemKey,
} from "../utils/startingEquipmentKeys";

interface Params {
  readonly character: Character;
  readonly inventory?: Inventory;
  readonly lang: string;
  readonly referenceClass?: CharacterClass;
  readonly referenceBackground?: Background;
}

export function useStartingEquipmentPayload({
  character,
  inventory = undefined,
  lang,
  referenceClass = undefined,
  referenceBackground = undefined,
}: Params) {
  const { getValues } = useFormContext();

  const toAddItemRequest = (name: string, quantity: number): AddItemRequest => {
    const referenceEquipment = findReferenceEquipment(name as never);

    return {
      name,
      quantity,
      inventoryId: character.inventoryId,
      hasUses: referenceEquipment?.uses !== undefined,
      isContainer: referenceEquipment?.isContainer ?? false,
      buff: referenceEquipment?.buff,
    };
  };

  const mergeRequests = (requests: AddItemRequest[]) => {
    const map = new Map<string, AddItemRequest>();

    requests.forEach((request) => {
      const key = `${request.name}::${request.buff ?? ""}`;
      const existing = map.get(key);

      if (!existing) {
        map.set(key, { ...request });
        return;
      }

      existing.quantity += request.quantity;
    });

    return Array.from(map.values());
  };

  const getPossessionLabel = (item: StartingEquipmentItem) => {
    const label = lang === "fr" ? item.fr : item.en;
    const quantity = item.quantity ?? 1;
    return quantity > 1 ? `${quantity} x ${label}` : label;
  };

  const addChoiceRequest = (
    item: StartingEquipmentItem,
    itemKey: string,
    pushItem: (name?: string, quantity?: number) => void,
  ) => {
    if (!item.choices) {
      return;
    }

    const selected = getValues(`${itemKey}.choice`) as string | undefined;
    pushItem(selected, item.quantity ?? 1);
  };

  const addBundleRequests = (
    item: StartingEquipmentItem,
    itemKey: string,
    pushItem: (name?: string, quantity?: number) => void,
  ) => {
    item.bundleItems?.forEach((bundleItem, index) => {
      if ("name" in bundleItem) {
        pushItem(bundleItem.name, bundleItem.quantity ?? 1);
        return;
      }

      if ("choices" in bundleItem && bundleItem.choices) {
        const selected = getValues(`${itemKey}.bundle-${index}`) as
          | string
          | undefined;
        pushItem(selected, 1);
      }
    });
  };

  const resolveStartingItem = (
    item: StartingEquipmentItem,
    itemKey: string,
  ) => {
    const requests: AddItemRequest[] = [];
    let goldToAdd = 0;
    const possessionsToAdd: string[] = [];

    const pushItem = (name?: string, quantity = 1) => {
      if (!name || quantity <= 0) {
        return;
      }

      requests.push(toAddItemRequest(name, quantity));
    };

    if (item.gold) {
      goldToAdd += item.gold * (item.quantity ?? 1);
    }

    if (item.name && !item.choices) {
      pushItem(item.name, item.quantity ?? 1);
    }

    const isPossession =
      !item.name && !item.gold && !item.bundleItems && !item.choices;
    if (isPossession) {
      possessionsToAdd.push(getPossessionLabel(item));
    }

    addChoiceRequest(item, itemKey, pushItem);
    addBundleRequests(item, itemKey, pushItem);

    return { requests, goldToAdd, possessionsToAdd };
  };

  const getSelectedStartingItems = (
    selectedClassIndexes: (number | null)[],
    selectedBackgroundIndexes: (number | null)[],
  ) => {
    const classItems =
      referenceClass?.startingEquipment.equipment.groups
        .map((group, groupIndex) => {
          const selectedItemIndex = selectedClassIndexes[groupIndex];
          if (selectedItemIndex === null || selectedItemIndex === undefined) {
            return null;
          }

          return {
            item: group[selectedItemIndex],
            itemKey: buildClassStartingEquipmentItemKey(
              groupIndex,
              selectedItemIndex,
            ),
          };
        })
        .filter(
          (entry): entry is { item: StartingEquipmentItem; itemKey: string } =>
            entry?.item != null,
        ) ?? [];

    const backgroundItems =
      referenceBackground?.startingEquipment.groups
        .map((group, groupIndex) => {
          const selectedItemIndex = selectedBackgroundIndexes[groupIndex];
          if (selectedItemIndex === null || selectedItemIndex === undefined) {
            return null;
          }

          return {
            item: group[selectedItemIndex],
            itemKey: buildBackgroundStartingEquipmentItemKey(
              groupIndex,
              selectedItemIndex,
            ),
          };
        })
        .filter(
          (entry): entry is { item: StartingEquipmentItem; itemKey: string } =>
            entry?.item != null,
        ) ?? [];

    return [...classItems, ...backgroundItems];
  };

  const buildStartingEquipmentPayload = (
    selectedClassIndexes: (number | null)[],
    selectedBackgroundIndexes: (number | null)[],
  ): AddStartingEquipmentRequest => {
    const selectedItems = getSelectedStartingItems(
      selectedClassIndexes,
      selectedBackgroundIndexes,
    );

    const resolved = selectedItems.map(({ item, itemKey }) =>
      resolveStartingItem(item, itemKey),
    );

    return {
      items: mergeRequests(resolved.flatMap((item) => item.requests)),
      gold: {
        GP:
          (inventory?.currency.GP ?? 0) +
          resolved.reduce((sum, item) => sum + item.goldToAdd, 0),
      },
      possessions: {
        possessions: [
          inventory?.possessions?.trim(),
          ...resolved.flatMap((item) => item.possessionsToAdd),
        ]
          .filter((entry) => !!entry)
          .join("\n"),
      },
    };
  };

  return { buildStartingEquipmentPayload };
}
