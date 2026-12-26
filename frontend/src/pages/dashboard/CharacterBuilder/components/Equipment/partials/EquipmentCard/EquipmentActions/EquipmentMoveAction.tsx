import Lucide from "@/components/Base/Lucide";
import useCharacterEquippedItems from "@/pages/dashboard/Characters/hooks/useCharacterEquippedItems";
import { useEffect, useMemo, useRef, useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import {
  CharacterEquipmentItem,
  ROOT_CONTAINER_ID,
} from "../../../utils/equipmentUtils";

interface Props {
  readonly character: Character;
  readonly item: CharacterEquipmentItem;
  readonly labels: {
    moveLabel: string;
    moveToContainerLabel: string;
  };
  readonly onMove: (containerId: string) => void;
  readonly lang: string;
}

export default function EquipmentMoveAction({
  character,
  item,
  labels,
  onMove,
  lang,
}: Props) {
  const [isMoveMenuOpen, setIsMoveMenuOpen] = useState(false);
  const moveMenuRef = useRef<HTMLDivElement>(null);

  const { allInventoryItems } = useCharacterEquippedItems(character);

  useEffect(() => {
    if (!isMoveMenuOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        moveMenuRef.current &&
        !moveMenuRef.current.contains(event.target as Node)
      ) {
        setIsMoveMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMoveMenuOpen]);

  const handleMove = (targetId: string) => {
    onMove(targetId);
    setIsMoveMenuOpen(false);
  };

  const moveTargets: { id: string; name: string }[] = useMemo(
    () =>
      [
        item.parentId !== ROOT_CONTAINER_ID
          ? {
              id: character.inventoryId,
              name: lang === "en" ? "Equipment" : "Équipement",
            }
          : null,
        ...allInventoryItems
          .filter(
            ({ isContainer, item: container }) =>
              isContainer && container.id !== item.parentId,
          )
          .map(({ item: container }) => ({
            id: container.id,
            name: container.name,
          })),
      ]
        .filter((container) => container !== null)
        .filter((container) => container.id !== item.parentId),
    [allInventoryItems, character.inventoryId, item.parentId, lang],
  );

  return (
    <div className="relative flex" ref={moveMenuRef}>
      <button
        type="button"
        className="gap-1.25 py-1.25 duration-50 inline-flex items-center rounded-sm border border-theme-1 bg-white px-2.5 text-[8px] uppercase leading-none tracking-normal text-theme-1 transition-all hover:bg-white hover:text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none"
        aria-expanded={isMoveMenuOpen}
        aria-haspopup="true"
        onClick={(e) => {
          e.stopPropagation();
          setIsMoveMenuOpen((previous) => !previous);
        }}
        disabled={moveTargets.length === 0}
      >
        {labels.moveLabel}
        <Lucide
          icon="ChevronUp"
          strokeWidth={2}
          size={8}
          className={`transition-transform ${
            isMoveMenuOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isMoveMenuOpen && (
        <div className="max-w-75 z-9999 absolute bottom-full left-1/2 mb-1 w-max -translate-x-1/2 overflow-hidden rounded-sm border border-[color-mix(in_srgb,#FEFEFE,#12181c_15%)] bg-[#fefefe] shadow-[0_0.375rem_0.75rem_color-mix(in_srgb,#000,transparent_50%)]">
          <div className="whitespace-nowrap px-4 py-1.5 text-xs font-bold uppercase text-[#75838b]">
            {labels.moveToContainerLabel}:
          </div>

          <ul className="m-0 list-none p-0">
            {moveTargets.map((target) => (
              <li key={target.id}>
                <button
                  type="button"
                  className="w-full truncate border-none bg-transparent px-4 py-1.5 text-left text-base hover:bg-[#f5f5f5]"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMove(target.id);
                  }}
                >
                  {target.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
