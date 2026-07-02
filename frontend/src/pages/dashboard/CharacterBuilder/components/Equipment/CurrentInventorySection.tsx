import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useMemo, useState } from "react";
import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem, Inventory } from "~dtos/dto/inventory";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import EquipmentCard from "./partials/EquipmentCard/EquipmentCard";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import { EquipmentSectionIds } from "./utils/equipment-section-ids";
import {
  getTotalWeight,
  mapEquipmentToSortable,
  sortEquipment,
} from "./utils/equipmentUtils";

export type CharacterEquipmentItem = {
  item: EquipmentItem;
  equipment: Equipment;
  hasParentContainer: boolean;
  isContainer: boolean;
  parentName?: string;
};

interface Props {
  readonly character: Character;
  readonly inventory?: Inventory;
  readonly sectionText: BuilderEquipmentText["currentInventory"];
  readonly lang: string;
}

export default function CurrentInventorySection({
  character,
  inventory = undefined,
  sectionText,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const mappedEquipmentItems: CharacterEquipmentItem[] = (() => {
    const result: CharacterEquipmentItem[] = [];

    const pushNonStackable = (
      item: EquipmentItem,
      equipment: Equipment,
      hasParentContainer: boolean,
      isContainer: boolean,
      parentName?: string,
    ) => {
      for (let i = 0; i < (item.quantity ?? 1); i += 1) {
        result.push({
          item,
          equipment,
          hasParentContainer,
          isContainer,
          parentName,
        });
      }
    };

    const handleItem = (
      item: EquipmentItem & { content?: EquipmentItem[] },
      equipment: Equipment,
      containerKey: string,
      hasParentContainer: boolean,
    ) => {
      if (item.content?.length) {
        processItems(item.content, String(item.name), true);
      }

      if (equipment.canStack) {
        result.push({
          item,
          equipment,
          hasParentContainer,
          isContainer: !!item.content?.length,
          parentName: hasParentContainer ? containerKey : undefined,
        });
      } else {
        pushNonStackable(
          item,
          equipment,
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
      items.forEach((item) => {
        const equipment = getReferenceEquipment(item);
        if (!equipment) {
          return;
        }

        handleItem(item, equipment, containerKey, hasParentContainer);
      });
    };

    processItems(inventory?.items ?? [], "ROOT", false);
    return result;
  })();

  const sortedEquipment = useMemo(() => {
    return mappedEquipmentItems
      .map((mappedItem) => ({
        mappedItem,
        sortable: mapEquipmentToSortable(
          mappedItem.equipment,
          lang,
          sectionText.equipmentCard.header.equipmentTypes,
          sectionText.equipmentCard.header.names,
        ),
      }))
      .sort((a, b) => sortEquipment(a.sortable, b.sortable, lang))
      .map(({ mappedItem }) => mappedItem);
  }, [mappedEquipmentItems, lang, sectionText]);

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
          sortedEquipment.map((item) => (
            <EquipmentCard
              key={`${item.item.id}`}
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
