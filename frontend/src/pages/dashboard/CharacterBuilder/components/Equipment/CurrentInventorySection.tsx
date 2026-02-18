import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useState } from "react";
import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem, Inventory } from "~dtos/dto/inventory";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import { EquipmentSectionIds } from ".";
import EquipmentCard from "./partials/EquipmentCard/EquipmentCard";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import { getTotalWeight } from "./utils/equipmentUtils";

export type CharacterEquipmentItem = {
  itemId: string;
  equipment: Equipment;
  quantity: number;
  isEquipped: boolean;
  chargeUsed: number | undefined;
  hasParentContainer: boolean;
  isContainer: boolean;
  parentName?: string;
};

interface Props {
  readonly character?: Character;
  readonly inventory?: Inventory;
  readonly sectionText: BuilderEquipmentText["currentInventory"];
  readonly lang: string;
}

export default function CurrentInventorySection({
  character = undefined,
  inventory = undefined,
  sectionText,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const mappedEquipmentItems: CharacterEquipmentItem[] = (() => {
    const result: CharacterEquipmentItem[] = [];

    const pushNonStackable = (
      itemId: string,
      equipment: Equipment,
      quantity: number,
      isEquipped: boolean,
      chargeUsed: number | undefined,
      hasParentContainer: boolean,
      isContainer: boolean,
      parentName?: string,
    ) => {
      for (let i = 0; i < quantity; i += 1) {
        result.push({
          itemId,
          equipment,
          hasParentContainer,
          isEquipped,
          chargeUsed,
          isContainer,
          parentName,
          quantity: 1,
        });
      }
    };

    const handleStackableItem = (
      item: EquipmentItem & { content?: EquipmentItem[] },
      equipment: Equipment,
      containerKey: string,
      hasParentContainer: boolean,
      stackMap: Map<
        string,
        {
          itemId: string;
          equipment: Equipment;
          quantity: number;
          isEquipped: boolean;
          chargeUsed?: number;
          hasParentContainer: boolean;
          isContainer: boolean;
          parentName?: string;
        }
      >,
    ) => {
      const key = `${containerKey}::${String(item.name)}`;
      const existing = stackMap.get(key);
      const addQty = item.quantity ?? 1;
      if (existing) {
        existing.quantity += addQty;
        existing.isEquipped = existing.isEquipped || item.isEquipped;
        existing.hasParentContainer =
          existing.hasParentContainer || hasParentContainer;
      } else {
        stackMap.set(key, {
          equipment,
          hasParentContainer,
          itemId: item.id,
          quantity: addQty,
          isEquipped: item.isEquipped,
          chargeUsed: item.chargeUsed,
          isContainer: !!item.content?.length,
          parentName: hasParentContainer ? containerKey : undefined,
        });
      }
    };

    const handleItem = (
      item: EquipmentItem & { content?: EquipmentItem[] },
      equipment: Equipment,
      containerKey: string,
      hasParentContainer: boolean,
      stackMap: Map<
        string,
        {
          itemId: string;
          equipment: Equipment;
          quantity: number;
          isEquipped: boolean;
          chargeUsed?: number;
          hasParentContainer: boolean;
          isContainer: boolean;
          parentName?: string;
        }
      >,
    ) => {
      if (item.content?.length) {
        processItems(item.content, String(item.name), true);
      }

      if (equipment.canStack) {
        handleStackableItem(
          item,
          equipment,
          containerKey,
          hasParentContainer,
          stackMap,
        );
      } else {
        const qty = item.quantity ?? 1;
        pushNonStackable(
          item.id,
          equipment,
          qty,
          item.isEquipped,
          item.chargeUsed,
          hasParentContainer,
          !!item.content?.length,
          hasParentContainer ? containerKey : undefined,
        );
      }
    };

    const processItems = (
      items: EquipmentItem[],
      containerKey: string,
      hasParentContainer: boolean,
    ) => {
      const stackMap = new Map<
        string,
        {
          itemId: string;
          equipment: Equipment;
          quantity: number;
          isEquipped: boolean;
          chargeUsed?: number;
          hasParentContainer: boolean;
          isContainer: boolean;
          parentName?: string;
        }
      >();

      items.forEach((item) => {
        const equipment = getReferenceEquipment(item);
        if (!equipment) {
          return;
        }

        handleItem(item, equipment, containerKey, hasParentContainer, stackMap);
      });

      for (const [, v] of stackMap) {
        result.push({
          itemId: v.itemId,
          equipment: v.equipment,
          quantity: v.quantity,
          isEquipped: v.isEquipped,
          chargeUsed: v.chargeUsed,
          hasParentContainer: v.hasParentContainer,
          isContainer: v.isContainer,
          parentName: v.parentName,
        });
      }
    };

    processItems(inventory?.items ?? [], "ROOT", false);
    return result;
  })();

  return (
    <>
      <EquipmentSectionHeader
        title={`${sectionText.tabTitle} (${
          inventory?.items.flat().length ?? 0
        })`}
        endContent={`${sectionText.totalWeight}: ${getTotalWeight(
          mappedEquipmentItems,
        )} lb`}
        isOpen={isOpen}
        onOpen={setIsOpen}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        {inventory?.items.flat().length ? (
          mappedEquipmentItems.map((item, idx) => (
            <EquipmentCard
              key={`${item.equipment.name}-${idx}`}
              character={character}
              item={item}
              lang={lang}
              text={sectionText.equipmentCard}
              sectionId={EquipmentSectionIds.CURRENT_INVENTORY}
              isReadonly={false}
            />
          ))
        ) : (
          <div>{sectionText.emptyInventory}</div>
        )}
      </EquipmentSectionBody>
    </>
  );
}
