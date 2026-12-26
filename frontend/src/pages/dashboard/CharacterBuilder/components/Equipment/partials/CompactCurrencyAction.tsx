import Lucide from "@/components/Base/Lucide";
import { useFormContext } from "@/hooks/useFormContext";
import CurrencySectionText from "@/locales/interfaces/CharacterBuilder/Equipment/CurrencySectionText";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { Inventory } from "~dtos/dto/inventory";
import { MoneyType } from "~dtos/enums/money-type";
import CurrencyModifier from "./CurrencyModifier";

interface Props {
  readonly inventory: Inventory;
  readonly sectionText: CurrencySectionText;
}

export default function CompactCurrencyAction({
  inventory,
  sectionText,
}: Props) {
  const { updateCurrencies } = useInventory(inventory.id);
  const { getValues, setValue } = useFormContext();

  const clearAdjustments = () => {
    setValue("update-currency", {
      CP: null,
      SP: null,
      EP: null,
      GP: null,
      PP: null,
    });
  };

  const handleCurrencyChange = (multiplier: number) => {
    const adjustments = getValues("update-currency");
    const adjust = (moneyType: MoneyType) =>
      inventory.currency[moneyType] +
      (adjustments[moneyType] ?? 0) * multiplier;

    updateCurrencies(
      {
        CP: adjust(MoneyType.COPPER),
        SP: adjust(MoneyType.SILVER),
        EP: adjust(MoneyType.ELECTRUM),
        GP: adjust(MoneyType.GOLD),
        PP: adjust(MoneyType.PLATINUM),
      },
      {
        onSuccess: clearAdjustments,
      },
    );
  };

  return (
    <div className="mb-2.5 border-t border-[#eaeaea] pt-2.5">
      <div>
        <h2 className="mt-0!">{sectionText.adjustCoins}</h2>
      </div>
      <div className="flex gap-2.5">
        {Object.values(MoneyType)
          .reverse()
          .map((moneyType) => (
            <CurrencyModifier
              key={moneyType}
              moneyType={moneyType}
              text={sectionText}
            />
          ))}
      </div>
      <div className="my-2.5 flex justify-center">
        <div className="mx-1.25">
          <button
            type="button"
            className="min-w-15 inline-block rounded-sm border border-transparent bg-[#40d250] px-2.5 py-1.5 font-roboto-condensed text-[10px] uppercase text-white transition-all duration-200 hover:bg-[#2bb43a] hover:shadow-[inset_0_0_10px_2px_#218b2c]"
            onClick={() => handleCurrencyChange(1)}
          >
            <span className="flex items-center">
              <span>
                <Lucide
                  className="mr-1.25 inline-flex size-3"
                  aria-hidden="true"
                  icon="Plus"
                />
                {sectionText.actions.add}
              </span>
            </span>
          </button>
        </div>
        <div className="mx-1.25">
          <button
            type="button"
            className="min-w-15 inline-block rounded-sm border border-transparent bg-[#d24040] px-2.5 py-1.5 font-roboto-condensed text-[10px] uppercase text-white transition-all duration-200 hover:bg-[#b42b2b] hover:shadow-[inset_0_0_10px_2px_#8b2121]"
            onClick={() => handleCurrencyChange(-1)}
          >
            <span className="flex items-center">
              <span>
                <Lucide
                  className="mr-1.25 inline-flex size-3"
                  aria-hidden="true"
                  icon="Minus"
                />
                {sectionText.actions.remove}
              </span>
            </span>
          </button>
        </div>
        <div className="mx-1.25">
          <button
            type="button"
            className="min-w-15 inline-block rounded-sm border border-theme-1 bg-white px-2.5 py-1.5 font-roboto-condensed text-[10px] uppercase text-theme-1 transition-all duration-200 hover:shadow-[0_0_2px_#e6e6e6]"
            onClick={clearAdjustments}
          >
            <span className="flex items-center">
              <span>
                <Lucide
                  className="mr-1.25 inline-flex size-3"
                  aria-hidden="true"
                  icon="X"
                />
                {sectionText.actions.clear}
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
