import { FormInput } from "@/components/Base/Form";
import { useFormContext } from "@/hooks/useFormContext";
import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { CharacterEquipmentItem } from "../../CurrentInventorySection";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText["description"]["actions"];
  readonly onAddClicked: (amountToAdd: number) => void;
  readonly onRemoveClicked: () => void;
  readonly onEquipClicked: () => void;
  readonly onUnequipClicked: () => void;
}

export default function EquipmentActionsSection({
  item,
  isReadonly = true,
  text,
  onAddClicked,
  onRemoveClicked,
  onEquipClicked,
  onUnequipClicked,
}: Props) {
  const { setValue, getValues, watch } = useFormContext();
  const { id: itemId, quantity: qty, isEquipped } = item.item;

  const fieldName = itemId
    ? `update-${item.equipment.name}-${itemId}`
    : `add-${item.equipment.name}`;

  const getCurrentFieldValue = () => {
    const watched = watch(fieldName);
    const formValue = watched ?? getValues(fieldName);

    if (formValue != null && formValue !== "") {
      return Number(formValue);
    }

    if (isReadonly) {
      return Number(qty && qty > 0 ? qty : 1);
    }

    return Number(qty ?? 1);
  };

  const maxValue = isReadonly ? 10 : 100000;

  const equipableItemTypes = new Set([
    EquipmentType.ARMOR,
    EquipmentType.WEAPON,
    EquipmentType.AMMUNITION,
    EquipmentType.ROD,
    EquipmentType.STAFF,
    EquipmentType.WAND,
    EquipmentType.WONDROUS_ITEM,
    EquipmentType.RING,
    EquipmentType.MOUNT,
    EquipmentType.VEHICLE_AIR,
    EquipmentType.VEHICLE_LAND,
    EquipmentType.VEHICLE_WATER,
  ]);

  const renderToggleEquipButton = () => (
    <button
      className={`min-w-10.75 min-h-5.5 p-1.25 duration-50 inline-block rounded-[3px] border border-[#96bf6b] text-[8px] uppercase transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none
        ${
          isEquipped
            ? "bg-[#96bf6b] text-white hover:bg-[#96bf6b] hover:text-white"
            : "bg-white text-[#96bf6b] hover:bg-white hover:text-[#96bf6b]"
        }`}
      onClick={(e) => {
        e.stopPropagation();
        isEquipped ? onUnequipClicked() : onEquipClicked();
      }}
    >
      {isEquipped ? text.unequip : text.equip}
    </button>
  );

  return (
    <div className="mt-2.5 flex flex-wrap items-center justify-center border-t border-t-[#f1f1f1] pt-2.5">
      {((!isReadonly && item.equipment.canStack) || isReadonly) && (
        <div className="min-w-75 mb-2.5 flex w-full flex-col items-center justify-center xs:flex-row">
          <div className="max-w-62.5 flex w-full flex-col items-center justify-center xs:flex-row">
            <div className="mr-1.25 font-bold">
              {isReadonly ? text.amountToAdd : text.totalQuantity}
            </div>
            <div className="flex items-center">
              <div>
                <button
                  className={clsx([
                    "duration-50 m-0 inline-block rounded-[3px] border border-transparent bg-[#96bf6b] px-2 py-1.5 align-baseline font-roboto-condensed text-[10px] uppercase text-white transition-all ",
                    "opacity-100 disabled:bg-[#eaeaea] disabled:text-[#777]",
                    "before:bg-position-[-17px_0] before:block before:size-4 before:bg-plus-minus-white before:bg-cover before:bg-no-repeat",
                  ])}
                  disabled={getCurrentFieldValue() <= 1}
                  onClick={(e) => {
                    e.stopPropagation();
                    setValue(fieldName, getCurrentFieldValue() - 1);
                  }}
                >
                  <span></span>
                </button>
              </div>
              <div>
                <FormInput
                  className="w-15 mx-0.75 text-center"
                  min={1}
                  max={maxValue}
                  type="number"
                  name={fieldName}
                  value={getCurrentFieldValue()}
                  onChange={(e) =>
                    setValue(fieldName, Number(e.currentTarget.value))
                  }
                  onBlur={(e) =>
                    setValue(fieldName, Number(e.currentTarget.value) || 1)
                  }
                />
              </div>
              <div>
                <button
                  className={clsx([
                    "duration-50 m-0 inline-block rounded-[3px] border border-transparent bg-[#96bf6b] px-2 py-1.5 align-baseline font-roboto-condensed text-[10px] uppercase text-white transition-all ",
                    "opacity-100 disabled:bg-[#eaeaea] disabled:text-[#777]",
                    "before:bg-position-[0_0] before:block before:size-4 before:bg-plus-minus-white before:bg-cover before:bg-no-repeat",
                  ])}
                  disabled={getCurrentFieldValue() >= maxValue}
                  onClick={(e) => {
                    e.stopPropagation();
                    setValue(fieldName, getCurrentFieldValue() + 1);
                  }}
                >
                  <span></span>
                </button>
              </div>
            </div>
          </div>

          <div>
            <button
              className="py-2.25 px-3.75 duration-50 inline-block rounded-[3px] border border-[#96bf6b] bg-[#96bf6b] text-[10px] uppercase text-white transition-all hover:bg-[#96bf6b] hover:text-white hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none"
              onClick={(e) => {
                e.stopPropagation();
                const amount = getCurrentFieldValue();
                onAddClicked(amount);
                setValue(fieldName, isReadonly ? 1 : amount);
              }}
            >
              <span>{isReadonly ? text.addItem : text.save}</span>
            </button>
          </div>
        </div>
      )}
      {!isReadonly && (
        <>
          {equipableItemTypes.has(item.equipment.equipmentType) &&
            renderToggleEquipButton()}
          <div
            className="flex cursor-pointer items-center text-xs"
            onClick={onRemoveClicked}
            onKeyDown={(e) => handleKeyboardEvent(e, () => onRemoveClicked())}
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
