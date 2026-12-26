import FormInput from "@/components/Base/Form/FormInput";
import CurrencySectionText from "@/locales/interfaces/CharacterBuilder/Equipment/CurrencySectionText";
import MoneyTypeIcon from "@/pages/dashboard/Characters/partials/MoneyTypeIcon";
import clsx from "clsx";
import { MoneyType } from "~dtos/enums/money-type";

interface Props {
  readonly moneyType: MoneyType;
  readonly text: CurrencySectionText;
}

export default function CurrencyModifier({ moneyType, text }: Props) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center">
        <div className="size-3.75">
          <MoneyTypeIcon moneyType={moneyType} className="size-3.75" />
        </div>
        <div className="mt-0.75 ml-0.75 font-roboto-condensed text-[13px] font-bold uppercase text-black">
          {text.currencyShort[moneyType]}
        </div>
      </div>
      <FormInput
        className={clsx([
          "w-full text-center",
          "[appearance:textfield]",
          "[&::-webkit-inner-spin-button]:appearance-none",
          "[&::-webkit-outer-spin-button]:appearance-none",
        ])}
        name={`update-currency.${moneyType}`}
        type="number"
        min={0}
        max={100000000}
      />
    </div>
  );
}
