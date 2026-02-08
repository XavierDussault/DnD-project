import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useState } from "react";
import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import { EquipmentSectionIds } from ".";
import EquipmentCard from "./partials/EquipmentCard/EquipmentCard";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import { getTotalWeight } from "./utils/equipmentUtils";

export type CharacterEquipmentItem = {
  equipment: Equipment;
  quantity: number;
  isEquipped: boolean;
  chargeUsed: number | undefined;
};

interface Props {
  readonly character?: Character;
  readonly sectionText: BuilderEquipmentText["currentInventory"];
  readonly lang: string;
}

export default function CurrentInventorySection({
  character,
  sectionText,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const mappedEquipmentItems: CharacterEquipmentItem[] = (() => {
    const result: CharacterEquipmentItem[] = [];

    const pushNonStackable = (
      equipment: Equipment,
      quantity: number,
      isEquipped: boolean,
      chargeUsed: number | undefined,
    ) => {
      for (let i = 0; i < quantity; i += 1) {
        result.push({ equipment, isEquipped, chargeUsed, quantity: 1 });
      }
    };

    const processItems = (items: any[], containerKey: string) => {
      const stackMap = new Map<
        string,
        {
          equipment: Equipment;
          quantity: number;
          isEquipped: boolean;
          chargeUsed?: number;
        }
      >();

      items.forEach((item) => {
        const equipment = getReferenceEquipment(item);
        if (!equipment) {
          return;
        }

        if (item.content?.length) {
          processItems(item.content, String(item.name));
        }

        if (equipment.canStack) {
          const key = `${containerKey}::${String(item.name)}`;
          const existing = stackMap.get(key);
          const addQty = item.quantity ?? 1;
          if (existing) {
            existing.quantity += addQty;
            existing.isEquipped = existing.isEquipped || item.isEquipped;
          } else {
            stackMap.set(key, {
              equipment,
              quantity: addQty,
              isEquipped: item.isEquipped,
              chargeUsed: item.chargeUsed,
            });
          }
        } else {
          const qty = item.quantity ?? 1;
          pushNonStackable(equipment, qty, item.isEquipped, item.chargeUsed);
        }
      });

      for (const [, v] of stackMap) {
        result.push({
          equipment: v.equipment,
          quantity: v.quantity,
          isEquipped: v.isEquipped,
          chargeUsed: v.chargeUsed,
        });
      }
    };

    processItems(character?.inventory.items ?? [], "ROOT");
    return result;
  })();

  return (
    <>
      <EquipmentSectionHeader
        title={`${sectionText.tabTitle} (${
          character?.inventory.items.flat().length ?? 0
        })`}
        endContent={`${sectionText.totalWeight}: ${getTotalWeight(
          mappedEquipmentItems,
        )} lb`}
        isOpen={isOpen}
        onOpen={setIsOpen}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        {character?.inventory.items.flat().length ? (
          mappedEquipmentItems.map((item, idx) => (
            <EquipmentCard
              key={`${item.equipment.name}-${idx}`}
              item={item}
              lang={lang}
              text={sectionText.equipmentCard}
              sectionId={EquipmentSectionIds.CURRENT_INVENTORY}
            />
          ))
        ) : (
          <div>{sectionText.emptyInventory}</div>
        )}
      </EquipmentSectionBody>
    </>
  );
}
