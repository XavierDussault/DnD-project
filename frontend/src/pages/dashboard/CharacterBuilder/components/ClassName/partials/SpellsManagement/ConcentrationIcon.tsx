import Concentration from "@/assets/icons/Concentration.svg?react";
import Tippy from "@/components/Base/Tippy";

export default function ConcentrationIcon({
  className,
}: Readonly<{ className?: string }>) {
  return (
    <Tippy content={"Concentration"}>
      <Concentration className={className} aria-hidden="true" />
    </Tippy>
  );
}
