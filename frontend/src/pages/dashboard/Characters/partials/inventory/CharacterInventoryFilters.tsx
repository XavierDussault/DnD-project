import { InputField } from "@/components/Base/Form/InputField";
import Lucide from "@/components/Base/Lucide";
import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import { filterWithLanguageQueryText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
import {
  CharacterEquipmentItem,
  getEquipmentName,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { useEffect, useState } from "react";

interface Props {
  readonly allInventoryItems: CharacterEquipmentItem[];
  readonly setFilteredItems: (items: CharacterEquipmentItem[]) => void;
  readonly text: CharacterInventoryText;
  readonly lang: string;
  readonly openManageInventorySlideover: () => void;
}

export default function CharacterInventoryFilters({
  allInventoryItems,
  setFilteredItems,
  text,
  lang,
  openManageInventorySlideover,
}: Props) {
  const [queryFilter, setQueryFilter] = useState<string>("");

  useEffect(() => {
    let filteredEquipment = allInventoryItems;

    filteredEquipment = filteredEquipment.filter(({ equipment }) =>
      filterWithLanguageQueryText(
        getEquipmentName(equipment, lang, text.equipmentNames),
        queryFilter,
      ),
    );

    setFilteredItems(filteredEquipment);
  }, [
    queryFilter,
    allInventoryItems,
    setFilteredItems,
    lang,
    text.equipmentNames,
  ]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between">
        <InputField
          name="equipmentFilter"
          startContent={<Lucide icon="Search" />}
          placeholder={text.searchPlaceholder}
          onChange={(e) => setQueryFilter(e.target.value.trim())}
          containerClassName="order-2 md:order-1 flex-1 md:w-[unset] mt-0"
          className="px-1.5 py-1"
        />
        <div className="order-1 mb-2.5 w-full pl-0 text-center md:order-2 md:m-0 md:w-[unset] md:pl-2.5">
          <button
            className="duration-50 min-h-5.5 p-1.25 ml-1.25 inline-block cursor-pointer rounded-sm border border-theme-1 font-roboto text-[8px] uppercase text-theme-1 transition-all hover:bg-white hover:shadow-[0_0_2px_#e6e6e6]"
            type="button"
            onClick={openManageInventorySlideover}
          >
            <span>{text.manageInventory}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
