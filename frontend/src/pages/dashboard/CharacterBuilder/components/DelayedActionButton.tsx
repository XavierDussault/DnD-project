import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

interface Props {
  readonly disabled?: boolean;
  readonly text: {
    baseText: string;
    confirm: string;
  };
  readonly onConfirm: () => void;
  readonly className?: string;
}

export default function DelayedActionButton({
  disabled = false,
  text,
  onConfirm,
  className = "",
}: Props) {
  const [phase, setPhase] = useState<"idle" | "confirm" | "done">("idle");
  const [countdown, setCountdown] = useState(3);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (phase === "confirm") {
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setPhase("idle");
            return 3;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [phase]);

  const handleClick = () => {
    if (phase === "idle") {
      setPhase("confirm");
      setCountdown(3);
    } else if (phase === "confirm") {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      setPhase("done");
      setTimeout(() => setPhase("idle"), 1500);
      onConfirm();
    }
  };

  return (
    <div className="flex justify-end">
      <button
        type="button"
        onClick={handleClick}
        className={clsx(
          className,
          "relative inline-block min-h-[22px] rounded-[3px] border border-[#c42e2d] p-[5px] text-[8px] leading-none text-[#c42e2d] hover:shadow-[inset_0_0_4px_2px_#e6e6e6] focus:shadow-[inset_0_0_4px_2px_#e6e6e6] active:shadow-[inset_0_0_4px_2px_#e6e6e6]",
          {
            "bg-[#267000]": !disabled && phase !== "idle",
            "bg-white": !disabled && phase === "idle",
            "border-transparent bg-[#eaeaea] text-[#777777] shadow-none":
              disabled,
          },
        )}
        disabled={disabled}
      >
        <span
          className={`transition-all duration-200 ${
            phase === "idle" ? "opacity-100" : "opacity-0"
          } ${disabled ? "text-[#777777]" : ""}`}
        >
          {text.baseText}
        </span>

        <span
          className={`absolute inset-0 flex items-center justify-center overflow-hidden text-white transition-all duration-200 ${
            phase === "confirm" ? "opacity-100" : "opacity-0"
          }`}
        >
          {`${text.confirm} (${countdown})`}
        </span>

        <span
          className={`absolute inset-0 flex items-center justify-center overflow-hidden text-white transition-all duration-200 ${
            phase === "done" ? "opacity-100" : "opacity-0"
          }`}
        >
          ✔
        </span>
      </button>
    </div>
  );
}
