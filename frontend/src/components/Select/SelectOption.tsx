import { handleKeyboardEvent } from "@/utils/eventHelper";

interface Props {
  readonly key: string;
  readonly isSelected: boolean;
  readonly handleClick: () => void;
  readonly text: string;
}

function SelectOption({ key, isSelected, handleClick, text }: Props) {
  return (
    <option
      key={key}
      aria-selected={isSelected}
      tabIndex={0}
      className={`cursor-pointer px-3 py-2.5 hover:bg-[#f1f5f9] ${
        isSelected ? "bg-primary text-white hover:bg-primary" : ""
      }`}
      onClick={handleClick}
      onKeyDown={(e) => handleKeyboardEvent(e, () => handleClick)}
    >
      {text}
    </option>
  );
}

export default SelectOption;
