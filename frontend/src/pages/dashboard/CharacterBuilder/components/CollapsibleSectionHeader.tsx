import Lucide from "@/components/Base/Lucide";
import useScreenSize from "@/hooks/useScreenSize";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import type { ReactNode } from "react";
import { DisplayMode } from "../../Characters/utils/enum/displayMode";

export interface SectionHeaderProps {
  readonly isOpen: boolean;
  readonly onOpen: (value: boolean) => void;
  readonly title: ReactNode;
  readonly extra?: ReactNode;
  readonly icon?: "chevron" | "atlas";
  readonly mode?: DisplayMode;
}

interface ModeStyles {
  borderClass: string;
  titleTextSize: string;
  chevronSize: number;
  chevronStroke?: string;
}

function getModeStyles(
  mode: DisplayMode,
  isOpen: boolean,
  isXSmallSize: boolean,
): ModeStyles {
  if (mode === DisplayMode.COMPACT) {
    return {
      borderClass: "border-l-[3px] border-l-theme-1",
      titleTextSize: "text-[13px]",
      chevronSize: 16,
      chevronStroke: isOpen ? "#242528" : "#999999",
    };
  }

  return {
    borderClass: "border-l-3 border-l-[#96bf6b]",
    titleTextSize: "text-[15px]",
    chevronSize: isXSmallSize ? 16 : 28,
    chevronStroke: "#a2acb2",
  };
}

export default function CollapsibleSectionHeader({
  isOpen,
  onOpen,
  title,
  extra,
  icon = "chevron",
  mode = DisplayMode.REGULAR,
}: SectionHeaderProps) {
  const { isXSmallSize } = useScreenSize();
  const toggle = () => onOpen(!isOpen);
  const styles = getModeStyles(mode, isOpen, isXSmallSize);
  const showAtlasIcon = mode === DisplayMode.REGULAR && icon === "atlas";

  return (
    <div
      className={clsx(
        "flex cursor-pointer items-center bg-[#f1f1f1] p-2.5 transition-all duration-200",
        isOpen && styles.borderClass,
      )}
      onClick={toggle}
      role="switch"
      aria-checked={isOpen}
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, toggle)}
    >
      <div className="min-w-0 flex-1 font-bold">
        <div className={clsx("flex items-center", styles.titleTextSize)}>
          {title}
        </div>
      </div>

      {extra && <div className="ml-1.25">{extra}</div>}

      {showAtlasIcon ? (
        <div
          aria-hidden="true"
          className={clsx(
            "ml-2 size-4 min-w-4 cursor-pointer bg-transparent bg-charsheet-atlas bg-cover",
            isOpen
              ? "[background-position-x:-17px]"
              : "[background-position-x:0px]",
          )}
        />
      ) : (
        <Lucide
          icon="ChevronUp"
          strokeWidth={2}
          size={styles.chevronSize}
          className={clsx(
            "ml-1.25 cursor-pointer transition-all duration-200",
            !isOpen && "rotate-180",
          )}
          stroke={styles.chevronStroke}
        />
      )}
    </div>
  );
}
