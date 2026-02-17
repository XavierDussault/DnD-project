import { FormInput } from "@/components/Base/Form";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { Inventory } from "~dtos/dto/inventory";
import { MoneyType } from "~dtos/enums/money-type";

interface Props {
  readonly inventory?: Inventory;
  readonly moneyType: MoneyType;
  readonly moneyTypeTranslated: string;
  readonly icon: string;
  readonly conversion?: string;
}

export default function CurrencyItem({
  inventory = undefined,
  moneyType,
  moneyTypeTranslated,
  icon,
  conversion,
}: Props) {
  const { updateCurrencies } = useInventory(inventory?.id);

  const handleCurrencyChange = (value: number) => {
    if (inventory) {
      updateCurrencies({ [moneyType]: value });
    }
  };

  return (
    <div>
      <div className="items-center bg-paper-white bg-size-[100%_65px] flex h-16.25 pl-2.5 pr-2 relative transition-[background-image] duration-200 ease-[cubic-bezier(.17,0.67,0.83,0.67)] z-2">
        <img src={icon} alt="" className="size-8 mr-2.5" />
        <div className=" flex-1 min-w-0 font-roboto">
          <div className="text-[18px] font-bold leading-[1.1]">
            {moneyTypeTranslated}
          </div>
          {conversion && (
            <div className="text-[#75838b] text-[10px] uppercase">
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
