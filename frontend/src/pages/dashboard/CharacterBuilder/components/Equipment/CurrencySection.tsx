import Copper from "@/assets/icons/currency/Copper.svg";
import Electrum from "@/assets/icons/currency/Electrum.svg";
import Gold from "@/assets/icons/currency/Gold.svg";
import Platinum from "@/assets/icons/currency/Platinum.svg";
import Silver from "@/assets/icons/currency/Silver.svg";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { getTotalInGoldPieces } from "@/pages/dashboard/Characters/utils/utils";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { MoneyType } from "~dtos/enums/money-type";
import CurrencyItem from "./partials/CurrencyItem";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
interface Props {
  readonly character?: Character;
  readonly sectiontext: BuilderEquipmentText["currency"];
}

export default function CurrencySection({
  character = undefined,
  sectiontext,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const goldTotal = getTotalInGoldPieces(character?.inventory.currency);

  const currencies: {
    moneyType: MoneyType;
    moneyTypeTranslated: string;
    conversion?: string;
    icon: string;
  }[] = [
    {
      moneyType: MoneyType.PLATINUM,
      moneyTypeTranslated: sectiontext.currencyLong[MoneyType.PLATINUM],
      icon: Platinum,
      conversion: `= 10 ${sectiontext.currencyShort[MoneyType.GOLD]}`,
    },
    {
      moneyType: MoneyType.GOLD,
      moneyTypeTranslated: sectiontext.currencyLong[MoneyType.GOLD],
      icon: Gold,
      conversion: `= 10 ${sectiontext.currencyShort[MoneyType.SILVER]}`,
    },

    {
      moneyType: MoneyType.ELECTRUM,
      moneyTypeTranslated: sectiontext.currencyLong[MoneyType.ELECTRUM],
      icon: Electrum,
      conversion: `= 5 ${sectiontext.currencyShort[MoneyType.SILVER]}`,
    },
    {
      moneyType: MoneyType.SILVER,
      moneyTypeTranslated: sectiontext.currencyLong[MoneyType.SILVER],
      icon: Silver,
      conversion: `= 10 ${sectiontext.currencyShort[MoneyType.COPPER]}`,
    },
    {
      moneyType: MoneyType.COPPER,
      moneyTypeTranslated: sectiontext.currencyLong[MoneyType.COPPER],
      icon: Copper,
    },
  ];

  return (
    <>
      <EquipmentSectionHeader
        title={sectiontext.tabTitle}
        endContent={`${sectiontext.totalInGPShort}: ${goldTotal}`}
        isOpen={isOpen}
        onOpen={setIsOpen}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        <div className="mt-2.5 mx-0 mb-3.75 text-center">
          <div className="text-[#75838b] text-[11px]">{sectiontext.totalInGPLong}</div>
          <div className="items-center flex justify-center">
             <img src={Gold} alt="Gold Piece Icon" className="size-5 mr-1.25" />
            <div className="font-roboto text-[28px] font-bold leading-[1.1]">{goldTotal}</div>
          </div>
        </div>
        {currencies.map((currency) => (
          <CurrencyItem
            key={currency.moneyType}
            moneyType={currency.moneyType}
            moneyTypeTranslated={currency.moneyTypeTranslated}
            conversion={currency.conversion}
            icon={currency.icon}
          />
        ))}
      </EquipmentSectionBody>
    </>
  );
}
