import DisadvantageIcon from "@/assets/icons/Disadvantage.svg?react";
import Tippy from "@/components/Base/Tippy";

export default function Disadvantage() {
  return (
    <Tippy content="Disadvantage" className="size-4.25 inline-block align-top">
      <DisadvantageIcon className="size-full" />
    </Tippy>
  );
}
