import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { useMemo } from "react";
import ChargesCounter from "../../../ChargesCounter";
import { CharacterEquipmentItem } from "../../utils/equipmentUtils";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly text: EquipmentCardText["description"]["charges"];
  readonly onChargeUpdated: (chargeUsed: number) => void;
}

export default function EquipmentChargesSection({
  item,
  text,
  onChargeUpdated,
}: Props) {
  const usesAmount = useMemo(() => item.equipment.uses?.amount, [item]);
  const chargesAmount = useMemo<number>(() => {
    return typeof usesAmount === "number" ? usesAmount : 0;
  }, [usesAmount]);
  const { chargeUsed } = item.item;

  return (
    <div className="mt-2.5 flex items-center border-t border-[#edeae8] pt-2.5">
      <div className="mr-1.25 font-roboto font-bold">{text.charges}</div>
      <div>
        <ChargesCounter
          chargesAmount={chargesAmount}
          chargeUsed={chargeUsed ?? 0}
          onChargeUpdated={onChargeUpdated}
          checkboxKeyPrefix={item.equipment.name}
          text={text}
        />
      </div>
    </div>
  );
}
