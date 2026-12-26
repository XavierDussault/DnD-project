import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { useState } from "react";

interface Props {
  readonly chargesAmount: number;
  readonly chargeUsed: number;
  readonly onChargeUpdated: (chargeUsed: number) => void;
  readonly checkboxKeyPrefix: string;
}

export default function ChargesCheckboxCounter({
  chargesAmount,
  chargeUsed,
  onChargeUpdated,
  checkboxKeyPrefix,
}: Props) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  return (
    <div className="flex flex-wrap">
      {Array.from({ length: chargesAmount }).map((_, index) => {
        const checked = index < (chargeUsed ?? 0);
        const lastCheckedIndex = (chargeUsed ?? 0) - 1;
        let inHoverRange = false;
        if (hoveredIndex !== null && lastCheckedIndex !== 0) {
          if (hoveredIndex > lastCheckedIndex) {
            inHoverRange = index > lastCheckedIndex && index <= hoveredIndex;
          } else {
            inHoverRange = index >= hoveredIndex && index <= lastCheckedIndex;
          }
        }

        return (
          <div
            key={`${checkboxKeyPrefix}-charge-${index}`}
            role="checkbox"
            aria-checked={checked}
            aria-label="use"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onChargeUpdated(
                chargeUsed === index + 1 ? chargeUsed - 1 : index + 1,
              );
            }}
            tabIndex={0}
            onKeyDown={(e) =>
              handleKeyboardEvent(e, () => {
                onChargeUpdated(
                  chargeUsed === index + 1 ? chargeUsed - 1 : index + 1,
                );
              })
            }
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={clsx([
              "m-0.5 size-5 min-w-5 cursor-pointer border border-[#d8d8d8] bg-white",
              inHoverRange &&
                "before:mt-0.75 before:mx-auto before:mb-0 before:block before:size-3 before:bg-[#c5313167]",
              checked &&
                "before:mt-0.75 before:mx-auto before:mb-0 before:block before:size-3 before:bg-theme-1",
            ])}
          ></div>
        );
      })}
    </div>
  );
}
