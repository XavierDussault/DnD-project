import { handleKeyboardEvent } from "@/utils/eventHelper";

interface Props {
  readonly isSelected: boolean;
  readonly handleClick: () => void;
  readonly text: string;
}

function SelectOption({ isSelected, handleClick, text }: Props) {
  return (
    <div
      aria-selected={isSelected}
      tabIndex={0}
      className={`cursor-pointer px-3 py-1 hover:bg-[#f1f5f9] ${
        isSelected ? "bg-primary text-white hover:bg-primary" : ""
      }`}
      onMouseDown={(event) => {
        event.preventDefault();
        event.stopPropagation();
        handleClick();
      }}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
      onKeyDown={(e) => handleKeyboardEvent(e, () => handleClick())}
      role="option"
    >
      {text}
    </div>
  );
}

export default SelectOption;
