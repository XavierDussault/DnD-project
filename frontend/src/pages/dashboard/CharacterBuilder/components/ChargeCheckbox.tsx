import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";

interface Props {
  readonly label?: string;
  readonly onChange: () => void;
  readonly checked: boolean;
}

export default function ChargeCheckbox({ label, onChange, checked }: Props) {
  const handleClick = (e: React.UIEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    onChange();
  };

  return (
    <div
      className="inline-flex cursor-pointer items-center"
      role="checkbox"
      aria-checked={checked}
      onClick={handleClick}
      onKeyDown={(e) => handleKeyboardEvent(e, () => handleClick(e))}
      tabIndex={0}
    >
      <div
        className={clsx([
          "size-5 min-w-5 border border-[#d8d8d8] bg-white",
          checked &&
            "before:mt-0.75 before:mx-auto before:mb-0 before:block before:size-3 before:bg-theme-1",
        ])}
      />
      {label && (
        <div className="ml-1.25 cursor-pointer text-[13px]">{label}</div>
      )}
    </div>
  );
}
