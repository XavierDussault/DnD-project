import Lucide from "@/components/Base/Lucide";
import useScreenSize from "@/hooks/useScreenSize";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import type { ReactNode } from "react";
export interface EquipmentSectionLayoutProps {
  readonly onOpen: (value: boolean) => void;
  readonly isOpen: boolean;
  readonly children?: ReactNode | null;
}

function EquipmentSectionLayout({
  onOpen,
  isOpen,
  children = null,
}: EquipmentSectionLayoutProps) {
  const { isXSmallSize } = useScreenSize();

  const handleEvents = () => onOpen(!isOpen);

  return (
    <div
      aria-checked={isOpen}
      role="switch"
      tabIndex={0}
      className={clsx([
        "flex cursor-pointer items-center bg-[#f1f1f1] p-2.5 transition-all duration-200",
        isOpen ? "border-l-3 border-l-[#96bf6b]" : "",
      ])}
      onClick={() => handleEvents()}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, () => handleEvents());
      }}
    >
      {children}
      <Lucide
        icon="ChevronUp"
        strokeWidth={2}
        size={isXSmallSize ? 16 : 28}
        className={`ml-1.25 cursor-pointer transition-all duration-200 ${
          isOpen ? "" : "rotate-180"
        }`}
      />
    </div>
  );
}

export default EquipmentSectionLayout;
