import AdvantageIcon from "@/assets/icons/Advantage.svg?react";
import Tippy from "@/components/Base/Tippy";
import clsx from "clsx";

interface Props {
  readonly className?: string;
}

export default function Advantage({ className }: Props) {
  return (
    <Tippy
      content="Advantage"
      className={clsx("size-4.25 inline-block align-top", className)}
    >
      <AdvantageIcon className="size-full" />
    </Tippy>
  );
}
