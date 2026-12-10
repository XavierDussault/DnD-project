import CurrencySectionText from "@/locales/interfaces/CharacterBuilder/Equipment/CurrencySectionText";
import MoneyTypeIcon from "@/pages/dashboard/Characters/partials/MoneyTypeIcon";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useState } from "react";
import { Inventory } from "~dtos/dto/inventory";
import { MoneyType } from "~dtos/enums/money-type";
import CompactCurrencyAction from "./partials/CompactCurrencyAction";
import CurrencyItem from "./partials/CurrencyItem";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import { getTotalInGoldPieces } from "./utils/moneyUtils";
interface Props {
  readonly inventory: Inventory;
  readonly sectionText: CurrencySectionText;
  readonly mode?: DisplayMode;
}

export default function CurrencySection({
  inventory,
  sectionText,
  mode = DisplayMode.REGULAR,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const goldTotal = getTotalInGoldPieces(inventory?.currency);

  const currencies: {
    moneyType: MoneyType;
    moneyTypeTranslated: string;
    conversionRegular?: string;
    conversionCompact?: string;
  }[] = [
    {
      moneyType: MoneyType.PLATINUM,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.PLATINUM],
      conversionRegular: `= 10 ${sectionText.currencyShort[MoneyType.GOLD]}`,
      conversionCompact: `1 ${
        sectionText.currencyShort[MoneyType.PLATINUM]
      } = 10 ${sectionText.currencyShort[MoneyType.GOLD]}`,
    },
    {
      moneyType: MoneyType.GOLD,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.GOLD],
      conversionRegular: `= 10 ${sectionText.currencyShort[MoneyType.SILVER]}`,
    },

    {
      moneyType: MoneyType.ELECTRUM,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.ELECTRUM],
      conversionRegular: `= 5 ${sectionText.currencyShort[MoneyType.SILVER]}`,
      conversionCompact: `1 ${sectionText.currencyShort[MoneyType.GOLD]} = 2 ${
        sectionText.currencyShort[MoneyType.ELECTRUM]
      }`,
    },
    {
      moneyType: MoneyType.SILVER,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.SILVER],
      conversionRegular: `= 10 ${sectionText.currencyShort[MoneyType.COPPER]}`,
      conversionCompact: `1 ${sectionText.currencyShort[MoneyType.GOLD]} = 10 ${
        sectionText.currencyShort[MoneyType.SILVER]
      }`,
    },
    {
      moneyType: MoneyType.COPPER,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.COPPER],
      conversionCompact: `1 ${
        sectionText.currencyShort[MoneyType.GOLD]
      } = 100 ${sectionText.currencyShort[MoneyType.COPPER]}`,
    },
  ];

  return (
    <>
      <EquipmentSectionHeader
        title={sectionText.tabTitle}
        endContent={
          mode === DisplayMode.REGULAR ? (
            `${sectionText.totalInGPShort}: ${goldTotal}`
          ) : (
            <span className="inline-flex items-center text-[13px] font-bold">
              {goldTotal}
              <MoneyTypeIcon
                moneyType={MoneyType.GOLD}
                className="ml-1.25 size-4"
                aria-hidden="true"
              />
            </span>
          )
        }
        isOpen={isOpen}
        onOpen={setIsOpen}
        mode={mode}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        {mode === DisplayMode.REGULAR && (
          <div className="mb-3.75 mx-0 mt-2.5 text-center">
            <div className="text-[11px] text-[#75838b]">
              {sectionText.totalInGPLong}
            </div>
            <div className="flex items-center justify-center">
              <MoneyTypeIcon
                moneyType={MoneyType.GOLD}
                className="mr-1.25 size-5"
                aria-hidden="true"
              />
              <div className="font-roboto text-[28px] font-bold leading-[1.1]">
                {goldTotal}
              </div>
            </div>
          </div>
        )}

        {currencies.map((currency) => (
          <CurrencyItem
            inventory={inventory}
            key={currency.moneyType}
            moneyType={currency.moneyType}
            moneyTypeTranslated={currency.moneyTypeTranslated}
            conversion={
              mode === DisplayMode.REGULAR
                ? currency.conversionRegular
                : currency.conversionCompact
            }
            toastText={sectionText.currencyUpdated}
            mode={mode}
          />
        ))}
        {mode === DisplayMode.COMPACT && (
          <CompactCurrencyAction
            inventory={inventory}
            sectionText={sectionText}
          />
        )}
      </EquipmentSectionBody>
    </>
  );
}
