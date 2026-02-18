import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useCallback, useMemo, useState } from "react";
import { EQUIPMENT_2014 } from "~dtos/constants/equipment/2014_rules/equipment-2014";
import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentSectionIds } from ".";
import EquipmentCard from "./partials/EquipmentCard/EquipmentCard";
import EquipmentFilters from "./partials/EquipmentFilters";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import { mapEquipmentToSortable, sortEquipment } from "./utils/equipmentUtils";

interface Props {
  readonly character?: Character;
  readonly sectionText: BuilderEquipmentText["addItems"];
  readonly lang: string;
}

export default function AddInventoryItemsSection({
  character,
  sectionText,
  lang,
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

  return (
    <>
      <EquipmentSectionHeader
        title={sectionText.tabTitle}
        isOpen={isOpen}
        onOpen={setIsOpen}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        <EquipmentFilters
          character={character}
          equipment={EQUIPMENT_2014}
          lang={lang}
          equipmentNames={sectionText.equipmentCard.header.names}
          text={sectionText.filters}
          setFilteredEquipment={setFilteredEquipment}
        />
        {visibleEquipment.map(({ equipment, nameLabel }, idx) => (
          <EquipmentCard
            key={`${nameLabel}-${idx}`}
            item={{
              itemId:"",
              equipment,
              isEquipped: false,
              quantity: 0,
              chargeUsed: 0,
              isContainer: false,
              hasParentContainer: false,
            }}
            character={character}
            lang={lang}
            text={sectionText.equipmentCard}
            sectionId={EquipmentSectionIds.ADD_ITEMS}
            isReadonly={true}
          />
        ))}

        {visibleCount < filteredEquipment.length && (
          <div className="text-center mt-3">
            <button
              onClick={loadMore}
              className={`block w-full align-baseline m-0 font-roboto-condensed text-[10px] bg-[#96bf6b] border-[#96bf6b] text-white py-2.25 px-3.75 border rounded-[3px] uppercase transition-all duration-50 hover:bg-[#96bf6b] hover:text-white hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:hover:shadow-none disabled:bg-[#f9f9f9] disabled:border-[#eaeaea] disabled:text-[#aaaaaa]`}
            >
              {sectionText.loadMore}
            </button>
          </div>
        )}
      </EquipmentSectionBody>
    </>
  );
}
