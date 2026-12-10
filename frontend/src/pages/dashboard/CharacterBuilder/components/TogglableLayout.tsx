// TogglableLayout.tsx
import Lucide from "@/components/Base/Lucide";
import useScreenSize from "@/hooks/useScreenSize";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import type { ReactNode } from "react";
import { DisplayMode } from "../../Characters/utils/enum/displayMode";

export interface TogglableLayoutProps {
  readonly onOpen: (value: boolean) => void;
  readonly isOpen: boolean;
  readonly isMissingValue?: boolean;
  readonly children?: ReactNode | null;
  readonly mode?: DisplayMode;
}

interface ModeStyles {
  containerClass: string;
  chevronSize: number;
}

function getModeStyles(
  mode: DisplayMode,
  isOpen: boolean,
  isMissingValue: boolean,
  isXSmallSize: boolean,
): ModeStyles {
  if (mode === DisplayMode.COMPACT) {
    return {
      containerClass: "flex cursor-pointer items-center",
      chevronSize: 20,
    };
  }

  return {
    containerClass: clsx(
      "h-16.25 bg-size-[100%_65px] relative z-10 flex cursor-pointer items-center bg-clip-border bg-repeat-round px-4 transition-[background-image] hover:bg-old-paper",
      isOpen ? "bg-old-paper duration-100" : "bg-paper-white duration-200",
      isMissingValue &&
        "before:z-3 bg-paper-white-highlight before:absolute before:-left-1 before:top-0 before:flex before:size-5 before:items-center before:justify-center before:rounded-[50%] before:bg-[#1c9aef] before:font-bold before:text-white before:content-['!'] hover:bg-old-paper-highlight",
    ),
    chevronSize: isXSmallSize ? 16 : 28,
  };
}

export default function TogglableLayout({
  onOpen,
  isOpen,
  isMissingValue = false,
  children = null,
  mode = DisplayMode.REGULAR,
}: TogglableLayoutProps) {
  const { isXSmallSize } = useScreenSize();
  const handleEvents = () => onOpen(!isOpen);
  const styles = getModeStyles(mode, isOpen, isMissingValue, isXSmallSize);

  return (
    <div
      aria-checked={isOpen}
      role="switch"
      tabIndex={0}
      className={styles.containerClass}
      onClick={() => handleEvents()}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, () => handleEvents());
      }}
    >
      {children}
      <Lucide
        icon="ChevronDown"
        strokeWidth={2}
        size={styles.chevronSize}
        className={clsx(
          "ml-1.25 cursor-pointer transition-all duration-200",
          isOpen && "rotate-180",
        )}
        color="#a2acb2"
      />
    </div>
  );
}
