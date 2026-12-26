import AddItemsText from "@/locales/interfaces/CharacterBuilder/Equipment/AddItemsText";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useCallback, useMemo, useState } from "react";
import { EQUIPMENT_2014 } from "~dtos/constants/equipment/2014_rules/equipment-2014";
import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import EquipmentCard from "./partials/EquipmentCard/EquipmentCard";
import EquipmentFilters from "./partials/EquipmentFilters";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import { EquipmentSectionIds } from "./utils/equipment-section-ids";
import {
  createUnownedEquipmentItem,
  mapEquipmentToSortable,
  sortEquipment,
} from "./utils/equipmentUtils";

interface Props {
  readonly character: Character;
  readonly sectionText: AddItemsText;
  readonly lang: string;
  readonly mode?: DisplayMode;
}

export default function AddInventoryItemsSection({
  character,
  sectionText,
  lang,
  mode = DisplayMode.REGULAR,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [filteredEquipment, setFilteredEquipment] =
    useState<Equipment[]>(EQUIPMENT_2014);
  const [visibleCount, setVisibleCount] = useState(() =>
    Math.min(25, EQUIPMENT_2014.length),
  );

  const sortedEquipment = useMemo(() => {
    return filteredEquipment
      .map((e) =>
        mapEquipmentToSortable(
          e,
          lang,
          sectionText.equipmentCard.header.equipmentTypes,
          sectionText.equipmentCard.header.names,
        ),
      )
      .sort((a, b) => sortEquipment(a, b, lang));
  }, [filteredEquipment, lang, sectionText]);

  const visibleEquipment = useMemo(
    () => sortedEquipment.slice(0, visibleCount),
    [sortedEquipment, visibleCount],
  );

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(EQUIPMENT_2014.length, prev + 25));
  }, []);

  const handleSetFiltered = useCallback((equipment: Equipment[]) => {
    setFilteredEquipment(equipment);
  }, []);

  return (
    <>
      <EquipmentSectionHeader
        title={sectionText.tabTitle}
        isOpen={isOpen}
        onOpen={setIsOpen}
        mode={mode}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        <EquipmentFilters
          character={character}
          equipment={EQUIPMENT_2014}
          lang={lang}
          equipmentNames={sectionText.equipmentCard.header.names}
          text={sectionText.filters}
          setFilteredEquipment={handleSetFiltered}
          mode={mode}
        />
        {visibleEquipment.map(({ equipment, nameLabel }, idx) => (
          <EquipmentCard
            key={`${nameLabel}-${idx}`}
            item={createUnownedEquipmentItem(equipment)}
            character={character}
            lang={lang}
            text={sectionText.equipmentCard}
            sectionId={EquipmentSectionIds.ADD_ITEMS}
            isReadonly={true}
            mode={mode}
          />
        ))}

        {visibleCount < filteredEquipment.length && (
          <div className="mt-3 text-center">
            <button
              onClick={loadMore}
              className={`py-2.25 px-3.75 duration-50 m-0 block w-full rounded-sm border align-baseline font-roboto-condensed text-[10px] uppercase text-white transition-all hover:text-white disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none
                ${
                  mode === DisplayMode.REGULAR
                    ? "border-[#96bf6b] bg-[#96bf6b] hover:bg-[#96bf6b] hover:shadow-[inset_0_0_4px_2px_#e6e6e6]"
                    : "border-theme-1 bg-theme-1 hover:bg-[#9c2727] hover:shadow-[inset_0_0_10px_2px_#731d1d]"
                }`}
            >
              {sectionText.loadMore}
            </button>
          </div>
        )}
      </EquipmentSectionBody>
    </>
  );
}
