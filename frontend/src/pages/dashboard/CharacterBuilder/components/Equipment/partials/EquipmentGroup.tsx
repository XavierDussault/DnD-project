import { useState } from "react";
import Item from "~dtos/constants/equipment/starting-equipment";
import StartingEquipmentItem, {
  StartingEquipmentItemProps,
} from "./StartingEquipmentItem";

interface Props extends StartingEquipmentItemProps {
  readonly group: Item[];
  readonly groupIndex: number;
  readonly onChange: (itemIndex: number | null) => void;
}

export default function EquipmentGroup({
  character,
  group,
  onChange,
  lang,
  text,
  groupIndex,
}: Props) {
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(
    null,
  );

  return (
    <div className="bg-white border border-[#eaeaea] rounded-[3px]">
      {group.map((item, itemIndex) => {
        const key = `class-starting-equipment-group-${groupIndex}-item-${itemIndex}`;
        return (
          <StartingEquipmentItem
            key={key}
            character={character}
            item={item}
            checked={selectedItemIndex === itemIndex}
            onClick={() => {
              const currentlySelected = selectedItemIndex === itemIndex;
              const newSelected = currentlySelected ? null : itemIndex;
              setSelectedItemIndex(newSelected);
              onChange(newSelected);
            }}
            lang={lang}
            text={text}
            itemKey={key}
            isFirstInGroup={itemIndex === 0}
            otherChecked={selectedItemIndex !== null && selectedItemIndex !== itemIndex}
          />
        );
      })}{" "}
    </div>
  );
}
