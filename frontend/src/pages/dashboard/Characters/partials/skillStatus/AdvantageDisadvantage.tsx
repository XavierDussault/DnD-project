import AdvantageDisadvantageIcon from "@/assets/icons/AdvantageDisadvantage.svg?react";
import Tippy from "@/components/Base/Tippy";
import clsx from "clsx";

interface Props {
  readonly className?: string;
}

export default function AdvantageDisadvantage({ className }: Props) {
  return (
    <Tippy
      content="Advantage/Disadvantage"
      className={clsx("size-4.25 inline-block align-top", className)}
    >
      <AdvantageDisadvantageIcon className="size-full" />
    </Tippy>
  );
}
