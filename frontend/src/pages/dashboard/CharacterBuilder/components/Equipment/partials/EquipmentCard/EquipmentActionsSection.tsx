import { FormInput } from "@/components/Base/Form";
import { useFormContext } from "@/hooks/useFormContext";
import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { CharacterEquipmentItem } from "../../CurrentInventorySection";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText["description"]["actions"];
  readonly isAdded?: boolean;
  readonly onAddClicked: (amountToAdd: number) => void;
  readonly onRemoveClicked: () => void;
  readonly onEquipClicked: () => void;
  readonly onUnequipClicked: () => void;
}

export default function EquipmentActionsSection({
  item,
  isReadonly = true,
  text,
  isAdded = false,
  onAddClicked,
  onRemoveClicked,
  onEquipClicked,
  onUnequipClicked,
}: Props) {
  const { setValue, getValues, watch } = useFormContext();

  const getCurrentFieldValue = () => {
    const fieldName = `add-${item.equipment.name}`;
    const watched = watch(fieldName);
    const current = watched ?? getValues(fieldName) ?? 1;
    return Number(current);
  };

  const renderToggleEquipButton = () => (
    <button
      className={`min-w-10.75 border-[#96bf6b] text-[8px] min-h-5.5 p-1.25 border rounded-[3px] inline-block uppercase transition-all duration-50 hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:hover:shadow-none disabled:bg-[#f9f9f9] disabled:border-[#eaeaea] disabled:text-[#aaaaaa]
        ${
          isAdded
            ? "bg-[#96bf6b] text-white hover:bg-[#96bf6b] hover:text-white"
            : "bg-white text-[#96bf6b] hover:bg-white hover:text-[#96bf6b]"
        }`}
      onClick={(e) => {
        e.stopPropagation();
        isAdded ? onUnequipClicked() : onEquipClicked();
      }}
    >
      {isAdded ? text.unequip : text.equip}
    </button>
  );

  return (
    <div className="items-center border-t border-t-[#f1f1f1] flex flex-wrap pt-2.5 mt-2.5 justify-center">
      {isReadonly ? (
        <>
          <div>
            <div className="min-w-75 items-center flex flex-col xs:flex-row justify-center mb-2.5 w-full">
              <div className="font-bold mr-1.25">{text.amountToAdd}</div>
              <div className="items-center flex">
                <div>
                  <button
                    className={clsx([
                      "py-1.5 px-2 bg-[#96bf6b] border border-transparent rounded-[3px] text-white inline-block font-roboto-condensed text-[10px] uppercase transition-all duration-50 m-0 align-baseline ",
                      "disabled:bg-[#eaeaea] disabled:text-[#777] opacity-100",
                      "before:bg-plus-minus-white before:bg-position-[-17px_0] before:bg-no-repeat before:bg-cover before:block before:size-4",
                    ])}
                    disabled={getCurrentFieldValue() <= 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      setValue(`add-${item.equipment.name}`, getCurrentFieldValue() - 1);
                    }}
                  >
                    <span></span>
                  </button>
                </div>
                <div>
                  <FormInput
                    className="w-15 mx-0.75 text-center"
                    min={1}
                    max={10}
                    type="number"
                    name={`add-${item.equipment.name}`}
                    defaultValue={1}
                    onChange={(e) => setValue(`add-${item.equipment.name}`, Number(e.currentTarget.value))}
                    onBlur={(e) => setValue(`add-${item.equipment.name}`, Number(e.currentTarget.value))}
                  />
                </div>
                <div>
                  <button
                    className={clsx([
                      "py-1.5 px-2 bg-[#96bf6b] border border-transparent rounded-[3px] text-white inline-block font-roboto-condensed text-[10px] uppercase transition-all duration-50 m-0 align-baseline ",
                      "disabled:bg-[#eaeaea] disabled:text-[#777] opacity-100",
                      "before:bg-plus-minus-white before:bg-position-[0_0] before:bg-no-repeat before:bg-cover before:block before:size-4",
                    ])}
                    disabled={getCurrentFieldValue() >= 10}
                    onClick={(e) => {
                      e.stopPropagation();
                      setValue(`add-${item.equipment.name}`, getCurrentFieldValue() + 1);
                    }}
                  >
                    <span></span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div>
            <button
              className="border-[#96bf6b] text-[10px] py-2.25 px-3.75 border rounded-[3px] inline-block uppercase transition-all duration-50 hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:hover:shadow-none disabled:bg-[#f9f9f9] disabled:border-[#eaeaea] disabled:text-[#aaaaaa] bg-[#96bf6b] text-white hover:bg-[#96bf6b] hover:text-white"
              onClick={() => onAddClicked(getCurrentFieldValue())}
            >
              <span>{text.addItem}</span>
            </button>
          </div>
        </>
      ) : (
        <>
          {renderToggleEquipButton()}
          <div
            className="items-center cursor-pointer flex text-xs"
            onClick={onRemoveClicked}
            onKeyDown={(e) => handleKeyboardEvent(e, () => onRemoveClicked())}
            tabIndex={0}
            role="button"
          >
            <span className="size-6 relative before:bg-charsheet-atlas-red before:bg-no-repeat before:bg-position-[-26px_0] before:block before:bg-size-[38px_12px] before:size-3 before:absolute before:-mt-1.5 before:-ml-1.5 before:top-[50%]  "></span>
            {text.removeItem}
          </div>
        </>
      )}
    </div>
  );
}
