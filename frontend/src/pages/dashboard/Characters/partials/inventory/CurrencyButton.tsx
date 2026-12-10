import Tippy from "@/components/Base/Tippy";
import MoneyTypeText from "@/locales/interfaces/Character/MoneyTypeShortText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { MoneyType } from "~dtos/enums/money-type";
import MoneyTypeIcon from "../MoneyTypeIcon";

interface Props {
  readonly currency: Record<MoneyType, number>;
  readonly onClick: () => void;
  readonly text: MoneyTypeText;
}

export default function CurrencyButton({ currency, onClick, text }: Props) {
  return (
    <div
      role="button"
      className="rounded-[3px] text-black"
      onClick={onClick}
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, onClick)}
    >
      <div className="box-border flex cursor-pointer items-start justify-center gap-0 rounded-sm bg-transparent p-1.5 text-left align-baseline font-roboto-condensed text-[13px] font-bold leading-none tracking-normal text-[#12181c] transition-all duration-300 hover:bg-[color-mix(in_srgb,#12181c,transparent_90%)]">
        {Object.entries(currency).map(
          ([moneyType, amount]) =>
            ((moneyType as MoneyType) === MoneyType.GOLD || amount > 0) && (
              <div
                className="mr-0.5 font-roboto-condensed text-sm font-bold uppercase"
                role="listitem"
                key={moneyType}
              >
                <Tippy
                  content={text[moneyType as MoneyType]}
                  className="flex items-center"
                >
                  <span className="mr-0.5 font-roboto-condensed text-sm font-bold uppercase">
                    {amount}
                  </span>
                  <span
                    aria-label={text[moneyType as MoneyType]}
                    className="size-4"
                  >
                    <MoneyTypeIcon
                      moneyType={moneyType as MoneyType}
                      className="size-4"
                    />
                  </span>
                </Tippy>
              </div>
            ),
        )}
      </div>
    </div>
  );
}
