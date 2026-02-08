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
      className="items-center inline-flex cursor-pointer"
      role="checkbox"
      aria-checked={checked}
      onClick={onChange}
      onKeyDown={(e) => handleKeyboardEvent(e, onChange)}
      tabIndex={0}
    >
      <div className="bg-white border border-[#d8dde3] text-[#242527] inline-flex text-base font-bold min-h-5 min-w-5 relative shadow-[inset_0_0_4px_0_rgba(138,177,198,0.48)]">
        {checked && (
          <Lucide
            icon="Check"
            size={15}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2"
            stroke="#00c680"
            strokeWidth={4}
          />
        )}
      </div>
      {label && (
        <div className="text-[13px] font-bold cursor-pointer ml-1.25">
          {label}
        </div>
      )}
    </div>
  );
}
