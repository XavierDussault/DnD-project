import { handleKeyboardEvent } from "@/utils/eventHelper";
import Lucide from "./Base/Lucide";

interface Props {
  readonly label?: string;
  readonly onChange: () => void;
  readonly checked: boolean;
}

export default function Checkbox({ label, onChange, checked }: Props) {
  return (
    <div
      className="inline-flex cursor-pointer items-center"
      role="checkbox"
      aria-checked={checked}
      onClick={onChange}
      onKeyDown={(e) => handleKeyboardEvent(e, onChange)}
      tabIndex={0}
    >
      <div className="relative inline-flex min-h-5 min-w-5 border border-[#d8dde3] bg-white text-base font-bold text-[#242527] shadow-[inset_0_0_4px_0_rgba(138,177,198,0.48)]">
        {checked && (
          <Lucide
            icon="Check"
            size={15}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            stroke="#00c680"
            strokeWidth={4}
          />
        )}
      </div>
      {label && (
        <div className="ml-1.25 cursor-pointer text-[13px] font-bold">
          {label}
        </div>
      )}
    </div>
  );
}
