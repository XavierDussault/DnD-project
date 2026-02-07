import { InputField } from "@/components/Base/Form/InputField";
import Lucide from "@/components/Base/Lucide";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { AllEquipmentNamesText } from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { filterWithLanguageQueryText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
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
  readonly text: BuilderEquipmentText["addItems"]["filters"];
  readonly lang: string;
  readonly equipmentNames: AllEquipmentNamesText;
}

export default function EquipmentFilters({
  character = undefined,
  equipment,
  setFilteredEquipment,
  text,
  lang,
  equipmentNames,
}: Props) {
  const [selectedTypes, setSelectedTypes] = useState<EquipmentType[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [queryFilter, setQueryFilter] = useState<string>("");
  const [typeFilterOpen, setTypeFilterOpen] = useState<boolean>(true);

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
        value: (item: Equipment) => isProficientWith(item, character),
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
      />

      <div className="my-2.5 mx-0">
        <div className="m-0">
          <div className="p-0 items-center bg-transparent border-transparent cursor-pointerflex text-[13px] font-medium gap-2 list-none text-left select-none w-full">
            <div
              className="items-center flex gap-0.5 flex-1"
              onClick={() => setTypeFilterOpen(!typeFilterOpen)}
              role="switch"
              aria-checked={typeFilterOpen}
              onKeyDown={(e) =>
                handleKeyboardEvent(e, () => setTypeFilterOpen(!typeFilterOpen))
              }
              tabIndex={0}
            >
              <div className="w-full">
                <div className="text-sm bold">{text.filterByType}</div>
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
            <div className="p-0 relative transition-[height] duration-300">
              <div className="flex flex-wrap mt-1">
                {typeFilters.buttons.map((filter) => (
                  <div
                    className="xs:flex-1/4 flex-1/3 m-0 pt-0 px-0.5 pb-1 w-15"
                    key={filter.key}
                  >
                    <button
                      className={clsx([
                        "border border-[#96bf6b] text-nowrap text-[8px] xs:text-[11px] w-full min-w-7.5 gap-1.5 py-1.25 px-3 items-center rounded-sm box-border cursor-pointer inline-flex font-roboto font-medium justify-center leading-[1.7333] no-underline uppercase transition-all duration-250 m-0 align-baseline",
                        filter.values.every((type) =>
                          selectedTypes.includes(type),
                        ) &&
                          "bg-[#96bf6b] border- text-white  hover:bg-[color-mix(in_srgb,#96bf6b,#232b2f_20%)]",
                        !filter.values.every((type) =>
                          selectedTypes.includes(type),
                        ) &&
                          "bg-white border text-[#96bf6b]  hover:shadow-[2px_color-mix(in_srgb,#96bf6b,#232b2f_20%)]",
                      ])}
                      onClick={() => toggleTypeFilter(filter.values)}
                    >
                      {filter.text}
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap mt-2.5">
                {typeFilters.checkbox.map((filter) => (
                  <div
                    className="xs:flex-1/4 flex-1/3 items-center flex pt-0 px-0 pb-2.5"
                    key={filter.key}
                  >
                    <div
                      className="items-center inline-flex cursor-pointer "
                      role="checkbox"
                      aria-checked={selectedConditions.includes(filter.key)}
                      onClick={() => toggleConditionFilter(filter.key)}
                      onKeyDown={(e) =>
                        handleKeyboardEvent(e, () =>
                          toggleConditionFilter(filter.key),
                        )
                      }
                      tabIndex={0}
                    >
                      <div className="bg-white border border-[#d8dde3] text-[#242527] inline-flex text-base font-bold min-h-5 min-w-5 relative shadow-[inset_0_0_4px_0_rgba(138,177,198,0.48)]">
                        {selectedConditions.includes(filter.key) && (
                          <Lucide
                            icon="Check"
                            size={15}
                            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2"
                            stroke="#00c680"
                            strokeWidth={4}
                             />
                        )}
                      </div>
                      <div className="text-[13px] font-bold cursor-pointer ml-1.25">
                        {filter.text}
                      </div>
                    </div>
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
