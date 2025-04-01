import { handleKeyboardEvent } from "@/utils/eventHelper";

interface Props {
  readonly isOpen: boolean;
  readonly handleEvent: () => void;
  readonly text: string;
  readonly extra?: string;
}

function SpellSectionHeader({ isOpen, handleEvent, text, extra = "" }: Props) {
  return (
    <div
      className={`flex cursor-pointer items-center bg-[#f1f1f1] p-2.5  ${
        isOpen ? "border-l-[3px] border-l-[#96bf6b]" : ""
      }`}
      onClick={handleEvent}
      role="switch"
      aria-checked={isOpen}
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, handleEvent)}
    >
      <div className="flex flex-1 items-center text-[15px] font-bold">
        {text}
        {extra && <span className="ml-[5px] text-xs font-normal">{extra}</span>}
      </div>
      <div
        aria-label={isOpen ? "Close" : "Open"}
        className={`ml-2 size-4 min-w-4 cursor-pointer bg-transparent bg-charsheet-atlas bg-cover ${
          isOpen
            ? "[background-position-x:-17px]"
            : "[background-position-x:0px]"
        }`}
        onClick={() => handleEvent()}
        role="switch"
        aria-checked={isOpen}
        tabIndex={0}
        onKeyDown={(e) => {
          handleKeyboardEvent(e, () => handleEvent());
        }}
      />
    </div>
  );
}
export default SpellSectionHeader;
