import AdvantageIcon from "@/assets/icons/Advantage.svg?react";
import Tippy from "@/components/Base/Tippy";

export default function Advantage() {
  return (
    <Tippy content="Advantage"  className="size-4.25 inline-block align-top">
      <AdvantageIcon className="size-full" />
    </Tippy>
  );
}
