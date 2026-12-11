import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useMemo, useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import EquipmentCard from "./partials/EquipmentCard/EquipmentCard";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import { EquipmentSectionIds } from "./utils/equipment-section-ids";
import {
  CharacterEquipmentItem,
  getTotalWeight,
  mapEquipmentToSortable,
  mapToCharacterEquipmentItem,
  sortEquipment,
} from "./utils/equipmentUtils";

interface Props {
  readonly character: Character;
  readonly inventory: Inventory;
  readonly sectionText: BuilderEquipmentText["currentInventory"];
  readonly lang: string;
}

export default function CurrentInventorySection({
  character,
  inventory,
  sectionText,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const mappedEquipmentItems: CharacterEquipmentItem[] = useMemo(() => {
    return inventory ? mapToCharacterEquipmentItem(inventory.items) : [];
  }, [inventory]);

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
          inventory?.items.length +
          inventory?.items.flatMap((item) => item.content?.flat()).length
        })`}
        endContent={`${sectionText.totalWeight}: ${getTotalWeight(
          mappedEquipmentItems,
          character.preferences.coinWeight,
          inventory.currency,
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
