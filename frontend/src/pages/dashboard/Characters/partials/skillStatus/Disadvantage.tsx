import DisadvantageIcon from "@/assets/icons/Disadvantage.svg?react";
import Tippy from "@/components/Base/Tippy";
import clsx from "clsx";

interface Props {
  readonly className?: string;
  readonly lang: string;
}

export default function Disadvantage({ className, lang }: Props) {
  return (
    <Tippy
      content={lang === "en" ? "Disadvantage" : "Désavantage"}
      className={clsx("size-4.25 inline-block align-top", className)}
    >
      <DisadvantageIcon className="size-full" />
    </Tippy>
  );
}
