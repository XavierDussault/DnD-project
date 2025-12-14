import clsx from "clsx";
import type { ReactNode } from "react";
import Lucide from "@/components/Base/Lucide";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import useScreenSize from "@/hooks/useScreenSize";
export interface TogglableLayoutProps {
  readonly onOpen: (value: boolean) => void;
  readonly isOpen: boolean;
  readonly isMissingValue?: boolean;
  readonly children?: ReactNode | null;
}

function TogglableLayout({
  onOpen,
  isOpen,
  isMissingValue = false,
  children = null,
}: TogglableLayoutProps) {
  const { isXSmallSize } = useScreenSize();

  const handleEvents = () => onOpen(!isOpen);

  return (
    <div
      aria-checked={isOpen}
      role="switch"
      tabIndex={0}
      className={clsx([
        "relative z-2 flex h-[65px] cursor-pointer items-center bg-paper-white bg-size-[100%_65px] bg-clip-border px-4 transition-[background-image] duration-200 hover:bg-old-paper",
        "[&.open]:bg-old-paper [&.open]:duration-100",
        "[&.missing]:bg-paper-white-highlight [&.missing]:before:absolute [&.missing]:before:-left-1 [&.missing]:before:top-0 [&.missing]:before:z-3 [&.missing]:before:flex [&.missing]:before:size-5 [&.missing]:before:items-center [&.missing]:before:justify-center [&.missing]:before:rounded-[50%] [&.missing]:before:bg-[#1c9aef] [&.missing]:before:font-bold [&.missing]:before:text-white [&.missing]:before:content-['!'] [&.missing]:hover:bg-old-paper-highlight [&.missing]:[&.open]:bg-old-paper-highlight",
        { open: isOpen },
        { missing: isMissingValue },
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
        className={`ml-[5px] cursor-pointer transition-all duration-200 ${
          !isOpen ? "rotate-180" : ""
        }`}
      />
    </div>
  );
}

export default TogglableLayout;
