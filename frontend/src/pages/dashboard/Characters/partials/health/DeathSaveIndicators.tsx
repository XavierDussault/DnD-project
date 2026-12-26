import Lucide from "@/components/Base/Lucide";
import clsx from "clsx";

interface Props {
  readonly activeIndicatorCount: number;
  readonly indicatorType: "success" | "failure";
  readonly size: "small" | "medium" | "large";
  readonly onIndicatorClick?: (index: number, isActive: boolean) => void;
}

export default function DeathSaveIndicators({
  activeIndicatorCount,
  indicatorType,
  size,
  onIndicatorClick,
}: Props) {
  return size === "large" ? (
    <div className="flex flex-row gap-2">
      {Array.from({ length: 3 }).map((_, arrayIndex) => {
        const index = arrayIndex + 1;
        const isActive = index <= activeIndicatorCount;

        return (
          <button
            key={`${indicatorType}-${size}-${arrayIndex}`}
            type="button"
            disabled={!onIndicatorClick}
            className={clsx(
              "flex size-10 appearance-none items-center justify-center border border-[#cbc6c3] bg-transparent p-0 shadow-[inset_0_0_4px_0_#dcd2c7]",
              onIndicatorClick && "cursor-pointer",
            )}
            onClick={() => onIndicatorClick?.(index, isActive)}
          >
            {isActive && (
              <Lucide
                icon="X"
                size={40}
                strokeWidth={4}
                className={clsx({
                  "text-[#d24040]": indicatorType === "failure",
                  "text-[#40d250]": indicatorType === "success",
                })}
              />
            )}
          </button>
        );
      })}
    </div>
  ) : (
    <span className={`flex ${size === "small" ? "gap-0.5" : "gap-1"}`}>
      {Array.from({ length: 3 }).map((_, index) => {
        const isActive = index + 1 <= activeIndicatorCount;
        return (
          <span
            key={`${indicatorType}-${size}-${index}`}
            className={clsx("rounded-full border", {
              "bg-[#d24040]": indicatorType === "failure" && isActive,
              "bg-[#40d250]": indicatorType === "success" && isActive,
              "size-2.5": size === "small",
              "size-3.75": size === "medium",
              "border-[#555555] bg-[#2b2b2a]": !isActive,
              "border-transparent": isActive,
            })}
          ></span>
        );
      })}
    </span>
  );
}
