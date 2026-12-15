import MoneyTypeText from "@/locales/interfaces/Character/MoneyTypeShortText";
import { ReactNode } from "react";
import CurrencyButton from "./CurrencyButton";
import InventoryInfosButton from "./InventoryInfosButton";

interface Props {
  readonly infosButtonChildren?: ReactNode;
  readonly currency: Record<string, number>;
  readonly text: MoneyTypeText;
  readonly onInfosButtonClick: () => void;
  readonly onCurrencyButtonClick: () => void;
}

export default function InventoryHeader({
  infosButtonChildren,
  currency,
  text,
  onInfosButtonClick,
  onCurrencyButtonClick,
}: Props) {
  return (
    <div className="mb-2.5 border-b border-[#eaeaea] pb-2.5">
      <div className="flex min-h-10 items-center justify-between gap-2">
        <InventoryInfosButton onClick={onInfosButtonClick}>
          {infosButtonChildren}
        </InventoryInfosButton>
        <CurrencyButton
          currency={currency}
          text={text}
          onClick={onCurrencyButtonClick}
        />
      </div>
    </div>
  );
}
