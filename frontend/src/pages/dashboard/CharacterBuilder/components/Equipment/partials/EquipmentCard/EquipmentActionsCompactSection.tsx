import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { useFormContext } from "react-hook-form";
import { CharacterEquipmentItem } from "../../utils/equipmentUtils";

interface Props {
  readonly item: CharacterEquipmentItem;
  readonly isReadonly?: boolean;
  readonly text: EquipmentCardText["description"]["actions"];
  readonly onAddClicked: (amountToAdd: number) => void;
  readonly onRemoveClicked: () => void;
  readonly onEquipClicked: () => void;
  readonly onUnequipClicked: () => void;
}

export default function EquipmentActionsCompactSection({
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

  const renderToggleEquipButton = () => (
    <button
      type="button"
      className={`gap-1.25 py-1.25 duration-50 flex items-center rounded-sm border border-theme-1 px-2.5 text-[8px] uppercase leading-none tracking-normal transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none
        ${
          isEquipped
            ? "bg-theme-1 text-[#f9fafa] hover:bg-[#96bf6b] hover:text-white"
            : "bg-white text-theme-1 hover:bg-white hover:text-[#96bf6b]"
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
    <div className="ct-item-detail__actions">
      <button
        className="Button_button__B9Kr5 ButtonVariants_primary__TMQ5y ButtonSizes_medium__uHe8x styles_xx-small__Q1OkG styles_themed__AiJUu styles_solid__2ijrG"
        data-testid="equip-item-button"
      >
        Unequip
      </button>
      <button
        className="Button_button__B9Kr5 ButtonVariants_primary__TMQ5y ButtonSizes_medium__uHe8x styles_xx-small__Q1OkG styles_themed__AiJUu styles_solid__2ijrG"
        aria-disabled="false"
        data-testid="attune-item-button"
      >
        Unattune
      </button>
      <div className="styles_buttonWithMenu__UdV8k">
        <span
          className="styles_trigger__c+PUL"
          aria-expanded="false"
          aria-haspopup="dialog"
        >
          <button
            className="Button_button__B9Kr5 ButtonVariants_primary__TMQ5y ButtonVariants_outline__v36Mn ButtonSizes_medium__uHe8x styles_xx-small__Q1OkG styles_themed__AiJUu styles_outline__lyFTR"
            data-testid="theme-button-with-menu-move"
          >
            Move
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
              width="1em"
              height="1em"
              className="styles_buttonIcon__ZAl3B"
            >
              <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path>
            </svg>
          </button>
        </span>
      </div>
      <button
        className="Button_button__B9Kr5 ButtonVariants_primary__TMQ5y ButtonVariants_outline__v36Mn ButtonSizes_medium__uHe8x styles_xx-small__Q1OkG styles_themed__AiJUu styles_outline__lyFTR"
        data-testid="delete-item-button"
      >
        Delete
      </button>
    </div>
  );
}
