import { InputField } from "@/components/Base/Form/InputField";
import Lucide from "@/components/Base/Lucide";
import Checkbox from "@/components/CheckBox";
import AddItemsText from "@/locales/interfaces/CharacterBuilder/Equipment/AddItemsText";
import { AllEquipmentNamesText } from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { filterWithLanguageQueryText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
import useCharacterSheet from "@/pages/dashboard/Characters/hooks/useCharacterSheet";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { useEffect, useState } from "react";
import Equipment from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { getEquipmentName, isProficientWith } from "../utils/equipmentUtils";

interface Props {
  readonly character?: Character;
  readonly equipment: Equipment[];
  readonly setFilteredEquipment: (equipment: Equipment[]) => void;
  readonly text: AddItemsText["filters"];
  readonly lang: string;
  readonly equipmentNames: AllEquipmentNamesText;
  readonly mode?: DisplayMode;
}

export default function EquipmentFilters({
  character = undefined,
  equipment,
  setFilteredEquipment,
  text,
  lang,
  equipmentNames,
  mode = DisplayMode.REGULAR,
}: Props) {
  const [selectedTypes, setSelectedTypes] = useState<EquipmentType[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [queryFilter, setQueryFilter] = useState<string>("");
  const [typeFilterOpen, setTypeFilterOpen] = useState<boolean>(true);

  const { characterSheet } = useCharacterSheet(character?.characterSheetId);

  const typeFilters = {
    buttons: [
      { text: text.armor, values: [EquipmentType.ARMOR], key: "armor" },
      { text: text.potion, values: [EquipmentType.POTION], key: "potion" },
      { text: text.ring, values: [EquipmentType.RING], key: "ring" },
      { text: text.rod, values: [EquipmentType.ROD], key: "rod" },
      { text: text.scroll, values: [EquipmentType.SCROLL], key: "scroll" },
      { text: text.staff, values: [EquipmentType.STAFF], key: "staff" },
      { text: text.wand, values: [EquipmentType.WAND], key: "wand" },
      { text: text.weapon, values: [EquipmentType.WEAPON], key: "weapon" },
      {
        text: text.wondrous,
        values: [EquipmentType.WONDROUS_ITEM],
        key: "wondrous",
      },
      {
        text: text.otherGear,
        values: Object.values(EquipmentType).filter(
          (type) =>
            ![
              EquipmentType.ARMOR,
              EquipmentType.POTION,
              EquipmentType.RING,
              EquipmentType.ROD,
              EquipmentType.SCROLL,
              EquipmentType.STAFF,
              EquipmentType.WAND,
              EquipmentType.WEAPON,
              EquipmentType.WONDROUS_ITEM,
            ].includes(type),
        ),
        key: "otherGear",
      },
    ],
    checkbox: [
      {
        text: text.proficient,
        value: (item: Equipment) =>
          isProficientWith(item, character, characterSheet),
        key: "proficient",
      },
      {
        text: text.common,
        value: (item: Equipment) => item.rarity === Rarity.COMMON,
        key: "common",
      },
      {
        text: text.isMagical,
        value: (item: Equipment) => item.isMagical,
        key: "magical",
      },
      {
        text: text.container,
        value: (item: Equipment) => item.isContainer,
        key: "container",
      },
    ],
  };

  const toggleTypeFilter = (types: EquipmentType[]) => {
    setSelectedTypes((prev) =>
      types.every((type) => prev.includes(type))
        ? prev.filter((type) => !types.includes(type))
        : [...prev, ...types],
    );
  };

  const toggleConditionFilter = (conditionKey: string) => {
    setSelectedConditions((prev) =>
      prev.includes(conditionKey)
        ? prev.filter((l) => l !== conditionKey)
        : [...prev, conditionKey],
    );
  };

  useEffect(() => {
    let filteredEquipment = equipment;

    if (selectedTypes.length > 0) {
      filteredEquipment = filteredEquipment.filter((item) =>
        selectedTypes.includes(item.equipmentType),
      );
    }

    if (selectedConditions.length > 0) {
      typeFilters.checkbox.forEach((filter) => {
        if (selectedConditions.includes(filter.key)) {
          filteredEquipment = filteredEquipment.filter((item) =>
            filter.value(item),
          );
        }
      });
    }

    filteredEquipment = filteredEquipment.filter((item) =>
      filterWithLanguageQueryText(
        getEquipmentName(item, lang, equipmentNames),
        queryFilter,
      ),
    );

    setFilteredEquipment(filteredEquipment);
  }, [selectedTypes, selectedConditions, queryFilter]);

  return (
    <div>
      <InputField
        name="equipmentFilter"
        label={text.searchLabel}
        startContent={<Lucide icon="Search" />}
        placeholder={text.searchPlaceholder}
        onChange={(e) => setQueryFilter(e.target.value.trim())}
        className={mode === DisplayMode.COMPACT ? "p-1.5" : undefined}
      />

      <div className="mx-0 my-2.5">
        <div className="m-0">
          <div className="flex w-full cursor-pointer select-none list-none items-center gap-2 border-transparent bg-transparent p-0 text-left text-[13px] font-medium">
            <div
              className="flex flex-1 items-center gap-0.5"
              onClick={() => setTypeFilterOpen(!typeFilterOpen)}
              role="switch"
              aria-checked={typeFilterOpen}
              onKeyDown={(e) =>
                handleKeyboardEvent(e, () => setTypeFilterOpen(!typeFilterOpen))
              }
              tabIndex={0}
            >
              <div className="w-full">
                <div className="text-sm font-bold">{text.filterByType}</div>
              </div>
              <div className="ml-auto"></div>
              <Lucide
                icon="ChevronDown"
                className={`m-0 transition-all duration-300 ${
                  typeFilterOpen && "rotate-180"
                }`}
                size={20}
                stroke="#a2acb2"
              />
            </div>
          </div>
          {typeFilterOpen && (
            <div className="relative p-0 transition-[height] duration-300">
              <div className="mt-1 flex flex-wrap">
                {typeFilters.buttons.map((filter) => {
                  const isSelected = filter.values.every((type) =>
                    selectedTypes.includes(type),
                  );

                  return (
                    <div
                      className="xs:flex-1/4 flex-1/3 w-15 m-0 px-0.5 pb-1 pt-0"
                      key={filter.key}
                    >
                      <button
                        type="button"
                        className={clsx(
                          mode === DisplayMode.REGULAR && [
                            "min-w-7.5 py-1.25 duration-250 m-0 box-border inline-flex w-full cursor-pointer items-center justify-center gap-1.5 text-nowrap rounded-sm border border-[#96bf6b] px-3 align-baseline font-roboto text-[8px] font-medium uppercase leading-[1.7333] no-underline transition-all xs:text-[11px]",
                            isSelected
                              ? "border- bg-[#96bf6b] text-white hover:bg-[color-mix(in_srgb,#96bf6b,#232b2f_20%)]"
                              : "border bg-white text-[#96bf6b] hover:shadow-[2px_color-mix(in_srgb,#96bf6b,#232b2f_20%)]",
                          ],
                          mode === DisplayMode.COMPACT && [
                            "py-1.25 box-border inline-flex w-full min-w-8 cursor-pointer items-center justify-center gap-1.5 text-nowrap rounded-sm border px-2.5 text-[8px] font-medium uppercase leading-none no-underline transition-[background-color] duration-[0.25s]",
                            isSelected
                              ? "border-theme-1 bg-theme-1 text-white hover:bg-[#9c2727] hover:text-white hover:shadow-[inset_0_0_10px_2px_#731d1d]"
                              : "border-theme-1 bg-white text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)]",
                          ],
                        )}
                        onClick={() => toggleTypeFilter(filter.values)}
                      >
                        {filter.text}
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="mt-2.5 flex flex-wrap">
                {typeFilters.checkbox.map((filter) => (
                  <div
                    className="xs:flex-1/4 flex-1/3 flex items-center px-0 pb-2.5 pt-0"
                    key={filter.key}
                  >
                    <Checkbox
                      checked={selectedConditions.includes(filter.key)}
                      onChange={() => toggleConditionFilter(filter.key)}
                      label={filter.text}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
