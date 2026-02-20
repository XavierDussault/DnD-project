import { FormInput } from "@/components/Base/Form";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { toastSuccess } from "@/utils/notification";
import { ComponentType, SVGProps } from "react";
import { Inventory } from "~dtos/dto/inventory";
import { MoneyType } from "~dtos/enums/money-type";

interface Props {
  readonly inventory?: Inventory;
  readonly moneyType: MoneyType;
  readonly moneyTypeTranslated: string;
  readonly icon: ComponentType<SVGProps<SVGSVGElement>>;
  readonly conversion?: string;
  readonly toastText: string;
}

export default function CurrencyItem({
  inventory = undefined,
  moneyType,
  moneyTypeTranslated,
  icon,
  conversion,
  toastText,
}: Props) {
  const Icon = icon;
  const { updateCurrencies } = useInventory(inventory?.id);

  const handleCurrencyChange = (value: number) => {
    if (inventory) {
      updateCurrencies({ [moneyType]: value });
      toastSuccess(toastText);
    }
  };

  return (
    <div>
      <div className="bg-size-[100%_65px] h-16.25 z-2 relative flex items-center bg-paper-white pl-2.5 pr-2 transition-[background-image] duration-200 ease-[cubic-bezier(.17,0.67,0.83,0.67)]">
        <Icon className="mr-2.5 size-8" aria-hidden="true" />
        <div className=" min-w-0 flex-1 font-roboto">
          <div className="text-[18px] font-bold leading-[1.1]">
            {moneyTypeTranslated}
          </div>
          {conversion && (
            <div className="text-[10px] uppercase text-[#75838b]">
              {conversion}
            </div>
          )}
        </div>
        <div>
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
        </div>
      </div>
    </div>
  );
}
