import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { useEquipmentInventoryActions } from "@/pages/dashboard/Characters/hooks/useEquipmentInventoryActions";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { CharacterEquipmentItem } from "../../../utils/equipmentUtils";
import EquipmentEquipAction from "./EquipmentEquipAction";
import EquipmentQuantityField from "./EquipmentQuantityField";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText["description"]["actions"];
  readonly actions: ReturnType<typeof useEquipmentInventoryActions>;
}

export default function EquipmentActionsRegularSection({
  item,
  isReadonly = true,
  text,
  actions,
}: Props) {
  return (
    <div className="mt-2.5 flex flex-wrap items-center justify-center border-t border-t-[#f1f1f1] pt-2.5">
      <EquipmentQuantityField
        item={item}
        isReadonly={isReadonly}
        text={text}
        actions={actions}
      />
      {!isReadonly && (
        <>
          <EquipmentEquipAction item={item} labels={text} actions={actions} />

          <div
            className="flex cursor-pointer items-center text-xs"
            onClick={actions.onRemoveClicked}
            onKeyDown={(e) =>
              handleKeyboardEvent(e, () => actions.onRemoveClicked())
            }
            tabIndex={0}
            role="button"
          >
            <span className="before:bg-position-[-26px_0] before:bg-size-[38px_12px] relative size-6 before:absolute before:left-1/2 before:top-1/2 before:-ml-1.5 before:-mt-1.5 before:block before:size-3 before:bg-charsheet-atlas-red before:bg-no-repeat "></span>
            {text.removeItem}
          </div>
        </>
      )}
    </div>
  );
}
