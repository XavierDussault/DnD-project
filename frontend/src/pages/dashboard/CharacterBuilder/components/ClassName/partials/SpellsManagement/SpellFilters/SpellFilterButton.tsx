import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import clsx from "clsx";
import { useState } from "react";

interface Props {
  readonly text: string;
  readonly onClick: () => void;
  readonly mode?: DisplayMode;
}

export default function SpellFilterButton({
  text,
  onClick,
  mode = DisplayMode.REGULAR,
}: Props) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="mb-1.5 mr-1.5">
      <button
        type="button"
        className={clsx(
          "py-1.25 box-border inline-flex min-w-8 cursor-pointer items-center justify-center gap-1.5 rounded-sm border font-medium uppercase no-underline transition-[background-color] duration-[0.25s]",
          mode === DisplayMode.REGULAR && [
            "border-[#96bf6b] px-3 text-sm leading-relaxed",
            "hover:shadow-[0_0_2px_color-mix(in_srgb,#96bf6b,#232b2f_20%)]",
            isActive ? "bg-[#96bf6b] text-white" : "bg-white text-[#96bf6b]",
          ],
          mode === DisplayMode.COMPACT && [
            "border-theme-1 px-2.5 text-[8px] leading-none",
            isActive
              ? "bg-theme-1 text-white hover:bg-[#9c2727] hover:text-white hover:shadow-[inset_0_0_10px_2px_#731d1d]"
              : "bg-white text-theme-1 hover:shadow-[0_0_2px_color-mix(in_srgb,#C53131,#232b2f_20%)]",
          ],
        )}
        onClick={() => {
          setIsActive(!isActive);
          onClick();
        }}
      >
        <div className="flex items-start justify-center">
          <span>{text}</span>
        </div>
      </button>
    </div>
  );
}
