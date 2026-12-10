import AdvantageIcon from "@/assets/icons/Advantage.svg?react";
import Tippy from "@/components/Base/Tippy";
import clsx from "clsx";

interface Props {
  readonly className?: string;
  readonly lang: string;
}

export default function Advantage({ className, lang }: Props) {
  return (
    <Tippy
      content={lang === "en" ? "Advantage" : "Avantage"}
      className={clsx("size-4.25 inline-block align-top", className)}
    >
      <AdvantageIcon className="size-full" />
    </Tippy>
  );
}
