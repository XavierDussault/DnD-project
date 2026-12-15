import { useFormContext } from "@/hooks/useFormContext";
import { CharacterEquipmentItem } from "../utils/equipmentUtils";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly isReadonly: boolean;
}

export default function useEquipmentQuantity({ item, isReadonly }: Props) {
  const { setValue, watch } = useFormContext();

  const { id: itemId, quantity: qty } = item.item;

  const fieldName = itemId
    ? `update-${item.equipment.name}-${itemId}`
    : `add-${item.equipment.name}`;

  const formValue = watch(fieldName);

  const value =
    formValue != null && formValue !== ""
      ? Number(formValue)
      : isReadonly
      ? Number(qty && qty > 0 ? qty : 1)
      : Number(qty ?? 1);

  const maxValue = isReadonly ? 10 : 100000;

  const onChange = (value: number) => {
    setValue(fieldName, value);
  };

  return {
    fieldName,
    value,
    maxValue,
    onChange,
  };
}
