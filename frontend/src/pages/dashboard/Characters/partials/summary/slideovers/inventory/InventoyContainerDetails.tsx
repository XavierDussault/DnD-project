import Lucide from "@/components/Base/Lucide";
import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import ChargeCheckbox from "@/pages/dashboard/CharacterBuilder/components/ChargeCheckbox";
import EquipmentDeleteAction from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentCard/EquipmentActions/EquipmentDeleteAction";
import EquipmentDescription from "@/pages/dashboard/CharacterBuilder/components/Equipment/partials/EquipmentCard/EquipmentDescription";
import { CharacterEquipmentItem } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import ContainerContentItem from "./container/ContainerContentItem";

interface Props {
  readonly character: Character;
  readonly item: CharacterEquipmentItem;
  readonly items: CharacterEquipmentItem[];
  readonly name: string;
  readonly text: CharacterInventoryText["slideover"];
  readonly lang: string;
}

export default function InventoryContainerDetails({
  character,
  item,
  items,
  name,
  text,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const { onRemoveClicked, onEquipClicked, onUnequipClicked } =
    useEquipmentInventoryActions(character, item, text.addItems.equipmentCard);

  return (
    <>
      <div className="pt-1.25 mb-2.5 border-b border-[#eaeaea] pb-2.5">
        <div
          className="flex cursor-pointer items-center bg-transparent p-0"
          onClick={() => setIsOpen(!isOpen)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => handleKeyboardEvent(e, () => setIsOpen(!isOpen))}
        >
          <div className="flex min-w-0 flex-1 items-center ">
            <div className="min-w-0 flex-1">
              <div className="flex items-center">
                <div className="pr-1.25">
                  <ChargeCheckbox
                    onChange={() => {
                      item.item.isEquipped
                        ? onUnequipClicked()
                        : onEquipClicked();
                    }}
                    checked={item.item.isEquipped}
                  />
                </div>
                <div className="ml-2.5">{text.containerDetails}</div>
              </div>
            </div>
            <div className="ml-1.25">
              <div className="relative">
                <EquipmentDeleteAction
                  label={text.addItems.equipmentCard.description.actions.delete}
                  onRemove={onRemoveClicked}
                />
              </div>
            </div>
          </div>
          <Lucide
            icon="ChevronUp"
            strokeWidth={2}
            size={20}
            className={clsx(
              "ml-1.25 cursor-pointer transition-all duration-200",
              !isOpen && "rotate-180",
            )}
            stroke={isOpen ? "#242528" : "#999999"}
          />
        </div>
      </div>
      {isOpen && (
        <EquipmentDescription
          item={item}
          character={character}
          text={text.addItems.equipmentCard}
          lang={lang}
          mode={DisplayMode.COMPACT}
          isReadonly={false}
        />
      )}
      <div>
        {items ? (
          items.map((containerItem) => (
            <ContainerContentItem
              key={containerItem.item.id}
              character={character}
              item={containerItem}
              lang={lang}
              text={text.addItems.equipmentCard}
              enableMoveAction
            />
          ))
        ) : (
          <div className="mt-2 text-center text-xs italic">
            {` ${text.noContents} ${name}.`}
          </div>
        )}
      </div>
    </>
  );
}
