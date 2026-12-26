import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import ChargeCheckbox from "@/pages/dashboard/CharacterBuilder/components/ChargeCheckbox";
import {
  canEquipItem,
  CharacterEquipmentItem,
} from "@/pages/dashboard/CharacterBuilder/components/Equipment/utils/equipmentUtils";

interface Props {
  readonly item?: CharacterEquipmentItem;
  readonly onEquippedChange: (itemId: string, isEquipped: boolean) => void;
  readonly text: CharacterInventoryText["tableHeaders"];
}

export default function EquipmentTableHeader({
  item,
  onEquippedChange,
  text,
}: Props) {
  return (
    <div className="pb-1.25 flex text-center font-roboto-condensed text-[11px] font-bold uppercase">
      <div className="w-10">
        {item && canEquipItem(item) ? (
          <ChargeCheckbox
            onChange={() =>
              onEquippedChange(item.item.id, !item.item.isEquipped)
            }
            checked={item.item.isEquipped}
          />
        ) : (
          text.active
        )}
      </div>
      <div className="w-50">{text.name}</div>
      <div className="w-12.5">{text.weight}</div>
      <div className="w-8.75">{text.qty}</div>
      <div className="w-12.5">{text.cost}</div>
      <div className="flex-1">{text.notes}</div>
    </div>
  );
}
