import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import useEquipmentQuantity from "../../../hooks/useEquipmentQuantity";
import { CharacterEquipmentItem } from "../../../utils/equipmentUtils";
import EquipmentQuantityControl from "./EquipmentQuantityControl";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly isReadonly: boolean;
  readonly text: EquipmentCardText["description"]["actions"];
  readonly actions: ReturnType<typeof useEquipmentInventoryActions>;
  readonly mode?: DisplayMode;
}

export default function EquipmentQuantityField({
  item,
  isReadonly,
  text,
  actions,
  mode = DisplayMode.REGULAR,
}: Props) {
  const { fieldName, value, maxValue, onChange } = useEquipmentQuantity({
    item,
    isReadonly,
  });

  const handleAddClicked = () => {
    actions.onAddClicked(value);
    onChange(isReadonly ? 1 : value);
  };
  return (
    ((!isReadonly && item.equipment.canStack) || isReadonly) && (
      <EquipmentQuantityControl
        fieldName={fieldName}
        value={value}
        maxValue={maxValue}
        label={isReadonly ? text.amountToAdd : text.totalQuantity}
        onChange={(newValue) => {
          onChange(newValue);
        }}
        onSubmit={handleAddClicked}
        submitLabel={isReadonly ? text.addItem : text.save}
        mode={mode}
      />
    )
  );
}
