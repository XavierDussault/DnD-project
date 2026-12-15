import clsx from "clsx";
import type { ReactNode } from "react";
import { DisplayMode } from "../../Characters/utils/enum/displayMode";

interface Props {
  readonly isOpen: boolean;
  readonly children?: ReactNode | null;
  readonly mode?: DisplayMode;
}

interface ModeStyles {
  containerClass: string;
  openContainerClass: string;
  closedContainerClass: string;
  openContentClass: string;
}

function getModeStyles(mode: DisplayMode): ModeStyles {
  if (mode === DisplayMode.COMPACT) {
    return {
      containerClass:
        "mt-1.25 group relative mb-4 border border-white bg-[#f9f9f9] p-2.5 text-sm transition-all duration-200",
      openContainerClass: "overflow-visible",
      closedContainerClass:
        "max-h-0 overflow-hidden border-none py-0 shadow-none hidden",
      openContentClass: "max-h-125 overflow-y-auto overflow-x-hidden",
    };
  }

  return {
    containerClass: clsx(
      "px-3.75 after:-inset-x-0.75 after:bg-size-[100%_24px] after:z-5 group relative -top-2.5 mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white text-sm leading-[1.7] transition-all duration-200",
      "after:absolute after:-bottom-2 after:h-6 after:bg-paper-bottom after:bg-no-repeat after:content-['']",
    ),
    openContainerClass: "overflow-visible",
    closedContainerClass:
      "max-h-0 overflow-hidden border-none py-0 after:hidden",
    openContentClass: "max-h-125 overflow-y-auto overflow-x-hidden py-6",
  };
}

export default function ToggableBody({
  isOpen,
  children = null,
  mode = DisplayMode.REGULAR,
}: Props) {
  const styles = getModeStyles(mode);

  return (
    <div
      className={clsx(
        styles.containerClass,
        isOpen ? styles.openContainerClass : styles.closedContainerClass,
      )}
    >
      <div
        className={clsx(
          "transition-all duration-200",
          isOpen ? styles.openContentClass : "max-h-0 overflow-hidden py-0",
        )}
      >
        {children}
      </div>
    </div>
  );
}
