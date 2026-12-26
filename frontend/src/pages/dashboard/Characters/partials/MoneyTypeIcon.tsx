import CopperIcon from "@/assets/icons/currency/Copper.svg?react";
import ElectrumIcon from "@/assets/icons/currency/Electrum.svg?react";
import GoldIcon from "@/assets/icons/currency/Gold.svg?react";
import PlatinumIcon from "@/assets/icons/currency/Platinum.svg?react";
import SilverIcon from "@/assets/icons/currency/Silver.svg?react";

import { ComponentType, SVGProps } from "react";
import { MoneyType } from "~dtos/enums/money-type";

const moneyTypeIcons: Record<
  MoneyType,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  [MoneyType.PLATINUM]: PlatinumIcon,
  [MoneyType.GOLD]: GoldIcon,
  [MoneyType.ELECTRUM]: ElectrumIcon,
  [MoneyType.SILVER]: SilverIcon,
  [MoneyType.COPPER]: CopperIcon,
};

interface Props {
  readonly moneyType: MoneyType;
  readonly className?: string;
}

interface Props {
  readonly moneyType: MoneyType;
  readonly className?: string;
}

export default function MoneyTypeIcon({ moneyType, className }: Props) {
  const Icon = moneyTypeIcons[moneyType];

  return <Icon className={className} />;
}
