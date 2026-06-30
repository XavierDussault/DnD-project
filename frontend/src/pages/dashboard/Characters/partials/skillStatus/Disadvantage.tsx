import DisadvantageIcon from "@/assets/icons/Disadvantage.svg?react";
import Tippy from "@/components/Base/Tippy";
import clsx from "clsx";

interface Props {
  readonly className?: string;
}

export default function Disadvantage({ className }: Props) {
  return (
    <Tippy
      content="Disadvantage"
      className={clsx("size-4.25 inline-block align-top", className)}
    >
      <DisadvantageIcon className="size-full" />
    </Tippy>
  );
}
