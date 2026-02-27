import AdvantageDisadvantageIcon from "@/assets/icons/AdvantageDisadvantage.svg?react";
import Tippy from "@/components/Base/Tippy";

export default function AdvantageDisadvantage() {
  return (
    <Tippy content="Advantage/Disadvantage"  className="size-4.25 inline-block align-top">
      <AdvantageDisadvantageIcon className="size-full" />
    </Tippy>
  );
}
