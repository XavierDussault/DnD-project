import Item from "~dtos/constants/equipment/starting-equipment";
import StartingEquipmentItem, {
  StartingEquipmentItemProps,
} from "./StartingEquipmentItem";

interface Props extends StartingEquipmentItemProps {
  readonly group: Item[];
  readonly groupIndex: number;
  readonly onChange: (itemIndex: number) => void;
  readonly selectedIndexes: (number | null)[];
  readonly itemKeyPrefix: string;
}

export default function EquipmentGroup({
  group,
  onChange,
  lang,
  text,
  groupIndex,
  selectedIndexes,
  itemKeyPrefix,
}: Props) {
  return (
    <div className="bg-white border border-[#eaeaea] rounded-[3px]">
      {group.map((item, itemIndex) => {
        const key = `${itemKeyPrefix}-${groupIndex}-item-${itemIndex}`;
        return (
          <StartingEquipmentItem
            key={key}
            item={item}
            checked={selectedIndexes[groupIndex] === itemIndex}
            onClick={() => {
              onChange(itemIndex);
            }}
            lang={lang}
            text={text}
            itemKey={key}
            isFirstInGroup={itemIndex === 0}
            otherChecked={
              selectedIndexes[groupIndex] !== null &&
              selectedIndexes[groupIndex] !== itemIndex
            }
          />
        );
      })}
    </div>
  );
}
