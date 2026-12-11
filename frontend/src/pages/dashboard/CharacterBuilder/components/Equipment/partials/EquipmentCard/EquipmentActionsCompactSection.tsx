import Lucide from "@/components/Base/Lucide";
import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import useCharacterEquippedItems from "@/pages/dashboard/Characters/hooks/useCharacterEquippedItems";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Character } from "~dtos/dto/character-dto";
import { CharacterEquipmentItem } from "../../utils/equipmentUtils";

interface Props {
  readonly character: Character;
  readonly item: CharacterEquipmentItem;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText["description"]["actions"];
  readonly onRemoveClicked: () => void;
  readonly onEquipClicked: () => void;
  readonly onUnequipClicked: () => void;
  readonly onAttuneClicked: () => void;
  readonly onUnattuneClicked: () => void;
  readonly onMoveToContainerClicked: (containerId: string) => void;
}

export default function EquipmentActionsCompactSection({
  character,
  item,
  isReadonly = true,
  text,
  onRemoveClicked,
  onEquipClicked,
  onUnequipClicked,
  onAttuneClicked,
  onUnattuneClicked,
  onMoveToContainerClicked,
}: Props) {
  const [isMoveMenuOpen, setIsMoveMenuOpen] = useState(false);
  const moveMenuRef = useRef<HTMLDivElement>(null);

  const { i18n } = useTranslation();
  const lang = i18n.language;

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

  const { canAttuneMoreItems } = useCharacterEquippedItems(character);

  const { isEquipped, isAttuned } = item.item;

  const displayAttunementButton =
    (item.equipment.requireAttunement.needsAttunement &&
      canAttuneMoreItems &&
      isEquipped) ||
    isAttuned;

  const renderToggleEquipButton = () => (
    <button
      type="button"
      className={`gap-1.25 py-1.25 duration-50 inline-flex items-center rounded-sm border border-theme-1 px-2.5 text-[8px] uppercase leading-none tracking-normal transition-all disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none
        ${
          isEquipped
            ? "bg-theme-1 text-white hover:bg-[color-mix(in_srgb,#C53131,#232b2f_20%)] hover:text-white"
            : "bg-white text-theme-1 hover:bg-white hover:text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)]"
        }`}
      onClick={(e) => {
        e.stopPropagation();
        isEquipped ? onUnequipClicked() : onEquipClicked();
      }}
    >
      {isEquipped ? text.unequip : text.equip}
    </button>
  );

  const renderAttunementButton = () => (
    <button
      type="button"
      className={`gap-1.25 py-1.25 duration-50 inline-flex items-center rounded-sm border border-theme-1 px-2.5 text-[8px] uppercase leading-none tracking-normal transition-all disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none
        ${
          isAttuned
            ? "bg-theme-1 text-white hover:bg-[color-mix(in_srgb,#C53131,#232b2f_20%)] hover:text-white"
            : "bg-white text-theme-1 hover:bg-white hover:text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)]"
        }`}
      onClick={(e) => {
        e.stopPropagation();
        isAttuned ? onUnattuneClicked() : onAttuneClicked();
      }}
    >
      {isAttuned ? text.unattune : text.attune}
    </button>
  );

  const { allInventoryItems } = useCharacterEquippedItems(character);

  const moveTargets = useMemo(() => {
    const containers = allInventoryItems
      .filter(
        (inventoryItem) =>
          inventoryItem.isContainer && inventoryItem.item.id !== item.parentId,
      )
      .map((container) => ({
        id: container.item.id,
        name: container.item.name,
      }));

    return [
      {
        id: character.inventoryId,
        name: lang === "en" ? "Equipment" : "Équipement",
      },
      ...containers,
    ].filter((target) => target.id !== item.parentId);
  }, [allInventoryItems, character.inventoryId, item.parentId, lang]);

  return isReadonly ? null : (
    <div className="relative mt-2.5 flex flex-wrap items-center justify-center gap-2 border-t border-[#eaeaea] pt-2.5">
      {renderToggleEquipButton()}
      {displayAttunementButton && renderAttunementButton()}
      <div className="relative" ref={moveMenuRef}>
        <button
          type="button"
          className="gap-1.25 py-1.25 duration-50 inline-flex items-center rounded-sm border border-theme-1 bg-white px-2.5 text-[8px] uppercase leading-none tracking-normal text-theme-1 transition-all hover:bg-white hover:text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)]"
          aria-expanded={isMoveMenuOpen}
          aria-haspopup="true"
          onClick={(e) => {
            e.stopPropagation();
            setIsMoveMenuOpen((previous) => !previous);
          }}
          disabled={moveTargets.length === 0}
        >
          {text.move}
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
              {text.moveToContainer}:
            </div>

            <ul className="m-0 list-none p-0">
              {moveTargets.map((target) => (
                <li key={target.id}>
                  <button
                    type="button"
                    className="w-full truncate border-none bg-transparent px-4 py-1.5 text-left text-base hover:bg-[#f5f5f5]"
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveToContainerClicked(target.id);
                      setIsMoveMenuOpen(false);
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
      <button
        className={
          "gap-1.25 py-1.25 duration-50 inline-flex items-center rounded-sm border border-theme-1 bg-white px-2.5 text-[8px] uppercase leading-none tracking-normal text-theme-1 transition-all hover:bg-white hover:text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none"
        }
        onClick={(e) => {
          e.stopPropagation();
          onRemoveClicked();
        }}
      >
        {text.delete}
      </button>
    </div>
  );
}
