import Copper from "@/assets/icons/currency/Copper.svg?react";
import Electrum from "@/assets/icons/currency/Electrum.svg?react";
import Gold from "@/assets/icons/currency/Gold.svg?react";
import Platinum from "@/assets/icons/currency/Platinum.svg?react";
import Silver from "@/assets/icons/currency/Silver.svg?react";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { SVGProps, ComponentType, useState } from "react";
import { Inventory } from "~dtos/dto/inventory";
import { MoneyType } from "~dtos/enums/money-type";
import CurrencyItem from "./partials/CurrencyItem";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import { getTotalInGoldPieces } from "./utils/equipmentUtils";
interface Props {
  readonly inventory?: Inventory;
  readonly sectionText: BuilderEquipmentText["currency"];
}

export default function CurrencySection({
  inventory = undefined,
  sectionText,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const goldTotal = getTotalInGoldPieces(inventory?.currency);

  const currencies: {
    moneyType: MoneyType;
    moneyTypeTranslated: string;
    conversion?: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
  }[] = [
    {
      moneyType: MoneyType.PLATINUM,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.PLATINUM],
      icon: Platinum,
      conversion: `= 10 ${sectionText.currencyShort[MoneyType.GOLD]}`,
    },
    {
      moneyType: MoneyType.GOLD,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.GOLD],
      icon: Gold,
      conversion: `= 10 ${sectionText.currencyShort[MoneyType.SILVER]}`,
    },

    {
      moneyType: MoneyType.ELECTRUM,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.ELECTRUM],
      icon: Electrum,
      conversion: `= 5 ${sectionText.currencyShort[MoneyType.SILVER]}`,
    },
    {
      moneyType: MoneyType.SILVER,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.SILVER],
      icon: Silver,
      conversion: `= 10 ${sectionText.currencyShort[MoneyType.COPPER]}`,
    },
    {
      moneyType: MoneyType.COPPER,
      moneyTypeTranslated: sectionText.currencyLong[MoneyType.COPPER],
      icon: Copper,
    },
  ];

  return (
    <>
      <EquipmentSectionHeader
        title={sectionText.tabTitle}
        endContent={`${sectionText.totalInGPShort}: ${goldTotal}`}
        isOpen={isOpen}
        onOpen={setIsOpen}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        <div className="mb-3.75 mx-0 mt-2.5 text-center">
          <div className="text-[11px] text-[#75838b]">
            {sectionText.totalInGPLong}
          </div>
          <div className="flex items-center justify-center">
            <Gold className="mr-1.25 size-5" aria-hidden="true" />
            <div className="font-roboto text-[28px] font-bold leading-[1.1]">
              {goldTotal}
            </div>
          </div>
        </div>
        {currencies.map((currency) => (
          <CurrencyItem
            inventory={inventory}
            key={currency.moneyType}
            moneyType={currency.moneyType}
            moneyTypeTranslated={currency.moneyTypeTranslated}
            conversion={currency.conversion}
            icon={currency.icon}
            toastText={sectionText.currencyUpdated}
          />
        ))}
      </EquipmentSectionBody>
    </>
  );
}
