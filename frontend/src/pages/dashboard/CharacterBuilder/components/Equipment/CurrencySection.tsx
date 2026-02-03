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

  return (
    <>
      <EquipmentSectionHeader
        title={sectiontext.tabTitle}
        endContent={`${sectiontext.totalInGPShort}: ${goldTotal}`}
        isOpen={isOpen}
        onOpen={setIsOpen}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        {Object.values(MoneyType).map((moneyype) => (
          <CurrencyItem key={moneyype} />
        ))}
      </EquipmentSectionBody>
    </>
  );
}
