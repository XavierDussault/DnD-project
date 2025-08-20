import Lucide from "@/components/Base/Lucide";
import { handleKeyboardEvent } from "@/utils/eventHelper";

export interface Props {
  readonly onOpen: (value: boolean) => void;
  readonly isOpen: boolean;
  readonly headerText: string;
}

export default function DiceRollSectionHeader({
  onOpen,
  isOpen,
  headerText,
}: Props) {
  const handleEvents = () => onOpen(!isOpen);

  return (
    <div
      className="flex cursor-pointer items-center border-l-[3px] border-l-[#96bf6b] bg-[#f1f1f1] p-2.5"
      aria-checked={isOpen}
      role="switch"
      tabIndex={0}
      onClick={() => handleEvents()}
      onKeyDown={(e) => {
        handleKeyboardEvent(e, () => handleEvents());
      }}
    >
      <div className="flex min-w-0 flex-1 items-center">
        <div className="min-w-0 flex-1">
          <div className="flex items-center font-bold leading-[1.1] ">
            {headerText}
          </div>
        </div>
      </div>
      <div className="ml-2.5 flex size-[18px] cursor-pointer items-center justify-center">
        <Lucide
          icon="ChevronUp"
          strokeWidth={2}
          size={18}
          className={`ml-[5px] cursor-pointer transition-all duration-200 ${
            !isOpen ? "rotate-180" : ""
          }`}
        />
      </div>
    </div>
  );
}
