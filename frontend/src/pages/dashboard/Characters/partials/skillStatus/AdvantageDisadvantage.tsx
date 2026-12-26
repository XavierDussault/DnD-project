import AdvantageDisadvantageIcon from "@/assets/icons/AdvantageDisadvantage.svg?react";
import Tippy from "@/components/Base/Tippy";
import clsx from "clsx";

interface Props {
  readonly className?: string;
  readonly lang: string;
}

export default function AdvantageDisadvantage({ className, lang }: Props) {
  return (
    <Tippy
      content={
        lang === "en" ? "Advantage/Disadvantage" : "Avantage/Désavantage"
      }
      className={clsx("size-4.25 inline-block align-top", className)}
    >
      <AdvantageDisadvantageIcon className="size-full" />
    </Tippy>
  );
}
