import RollBonusIcon from "@/assets/icons/RollBonus.svg?react";
import Tippy from "@/components/Base/Tippy";
import clsx from "clsx";

interface Props {
  readonly className?: string;
  readonly bonus?: number;
}

export default function RollBonus({ className, bonus }: Props) {
  return (
    <Tippy
      content={`+${bonus}`}
      className={clsx("size-4.25 inline-block align-top", className)}
    >
      <RollBonusIcon className="size-full" />
    </Tippy>
  );
}
