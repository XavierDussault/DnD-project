import { FormInput } from "@/components/Base/Form";
import MoneyTypeIcon from "@/pages/dashboard/Characters/partials/MoneyTypeIcon";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { toastSuccess } from "@/utils/notification";
import { Inventory } from "~dtos/dto/inventory";
import { MoneyType } from "~dtos/enums/money-type";

interface Props {
  readonly inventory: Inventory;
  readonly moneyType: MoneyType;
  readonly moneyTypeTranslated: string;
  readonly conversion?: string;
  readonly toastText: string;
  readonly mode?: DisplayMode;
}

export default function CurrencyItem({
  inventory,
  moneyType,
  moneyTypeTranslated,
  conversion,
  toastText,
  mode = DisplayMode.REGULAR,
}: Props) {
  const { updateCurrencies } = useInventory(inventory.id);

  const handleCurrencyChange = (value: number) => {
    if (inventory.currency[moneyType] !== value) {
      updateCurrencies(
        { [moneyType]: value },
        { onSuccess: () => toastSuccess(toastText) },
      );
    }
  };

  return (
    <div
      className={
        mode === DisplayMode.COMPACT
          ? "not-first:border-t border-dotted border-[#eaeaea] py-2.5"
          : ""
      }
    >
      <div
        className={
          mode === DisplayMode.REGULAR
            ? "bg-size-[100%_65px] h-16.25 z-2 relative flex items-center bg-paper-white pl-2.5 pr-2 transition-[background-image] duration-200 ease-[cubic-bezier(.17,0.67,0.83,0.67)]"
            : "flex"
        }
      >
        <MoneyTypeIcon
          moneyType={moneyType}
          className={
            mode === DisplayMode.REGULAR ? "mr-2.5 size-8" : "mr-2.5 size-6"
          }
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 font-roboto leading-none">
          <div
            className={`leading-[1.1] ${
              mode === DisplayMode.REGULAR
                ? "text-[18px] font-bold"
                : "text-[15px] font-normal"
            }`}
          >
            {moneyTypeTranslated}
          </div>
          {conversion && (
            <div className="text-[10px] uppercase text-[#75838b]">
              {conversion}
            </div>
          )}
        </div>
        <div>
          {mode === DisplayMode.COMPACT ? (
            <div className="py-px pr-3 font-roboto text-[15px] font-black leading-7">
              {inventory?.currency[moneyType] ?? 0}
            </div>
          ) : (
            <FormInput
              className="w-20 text-center"
              name={`currency.${moneyType}`}
              type="number"
              min={0}
              max={100000000}
              onBlur={(e) => {
                const { value } = e.currentTarget;
                const numericValue = value
                  ? Number.parseInt(value, 10)
                  : undefined;
                if (inventory?.currency[moneyType] !== (numericValue ?? null)) {
                  handleCurrencyChange(numericValue ?? 0);
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
