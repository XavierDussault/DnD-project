import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import { ContainerGroup } from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { useContainerSlideover } from "../../summary/slideovers/inventory/container/useContainerSlideover";
import EquipmentTableContainerRow from "./EquipmentTableContainerRow";
import EquipmentTableHeader from "./EquipmentTableHeader";
import InventoryItem from "./InventoryItem";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly name: string;
  readonly container: ContainerGroup;
  readonly text: CharacterInventoryText;
  readonly onEquippedChange: (itemId: string, isEquipped: boolean) => void;
  readonly lang: string;
}

export default function EquipmentContainerTable({
  character,
  equippedItems,
  name,
  container,
  text,
  lang,
  onEquippedChange,
}: Props) {
  const [showContents, setShowContents] = useState(true);

  const openContainerSlideover = useContainerSlideover(
    character,
    container,
    name,
    lang,
    text.slideover,
    container.item,
  );

  const handleClick = (e: React.UIEvent, action: () => void) => {
    e.stopPropagation();
    e.preventDefault();
    action();
  };

  const handleOpenSlideoverClick = (e: React.UIEvent) => {
    handleClick(e, () => {
      openContainerSlideover?.();
    });
  };

  const handleShowContentClick = (e: React.UIEvent) => {
    handleClick(e, () => setShowContents(!showContents));
  };

  return (
    <div className="[&+&]:mt-7.5">
      <EquipmentTableHeader
        item={container.item}
        onEquippedChange={onEquippedChange}
        text={text.tableHeaders}
      />
      <EquipmentTableContainerRow
        name={name}
        quantity={container.items.length}
        weight={container.weight}
        containerWeight={container.equipment?.weight ?? 0}
        capacity={container.capacity}
        handleOpenSlideoverClick={handleOpenSlideoverClick}
      />
      <div>
        {showContents && (
          <div>
            <div>
              {container.items.map((item) => (
                <InventoryItem
                  character={character}
                  equippedItems={equippedItems}
                  key={item.item.id}
                  item={item}
                  onEquippedChange={(isEquipped) =>
                    onEquippedChange(item.item.id, isEquipped)
                  }
                  lang={lang}
                  text={text}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="flex w-full flex-row justify-between border-t border-dotted border-[#eaeaea] pb-2 pt-1">
        <span
          role="button"
          className="cursor-pointer"
          onClick={handleOpenSlideoverClick}
          tabIndex={0}
          onKeyDown={(e) =>
            handleKeyboardEvent(e, () => handleOpenSlideoverClick)
          }
        >
          {`+ ${text.addItemsToContainer} ${name}`}
        </span>
        <span
          role="button"
          className="cursor-pointer"
          onClick={handleShowContentClick}
          tabIndex={0}
          onKeyDown={(e) =>
            handleKeyboardEvent(e, () => handleShowContentClick)
          }
        >
          {showContents ? text.hideContents : text.showContents}
        </span>
      </div>
    </div>
  );
}
