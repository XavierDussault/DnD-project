import FormLabel from "@/components/Base/Form/FormLabel";
import Lucide from "@/components/Base/Lucide";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useState } from "react";
import SpellFilterButton from "./SpellFilterButton";

interface Props {
  readonly labelText: string;
  readonly buttonTexts: string[];
  readonly onClick: (value: string) => void;
}

export default function FilterButtonLine({
  labelText,
  buttonTexts,
  onClick,
}: Props) {
  const [isOpen, setIsOpen] = useState(true);
  const handleEvents = () => setIsOpen(!isOpen);

  return (
    <div className="mx-0 my-2.5">
      <div className="rounded-xs m-0 overflow-hidden border-none bg-none shadow-none transition-[height] duration-300">
        <summary
          tabIndex={0}
          role="switch"
          aria-checked={isOpen}
          className="flex w-full cursor-pointer select-none list-none items-center gap-2 border-transparent bg-transparent text-left text-[13px] font-medium xs:text-[15px]"
          onClick={handleEvents}
          onKeyDown={(e) => handleKeyboardEvent(e, handleEvents)}
        >
          <div className="flex w-full items-center gap-2">
            <div>
              <FormLabel> {labelText}</FormLabel>
            </div>
            <div className="ml-auto" />
            <Lucide
              icon="ChevronDown"
              strokeWidth={2}
              className={`m-0 cursor-pointer text-[#374045] transition-all duration-300 ${
                isOpen ? "" : "rotate-180"
              }`}
            />
          </div>
        </summary>
        <div
          className={`relative p-0 transition-all duration-500 ${
            isOpen ? "max-h-75" : "max-h-0"
          }`}
        >
          <div className="mt-1 flex flex-wrap">
            {buttonTexts.map((text) => (
              <SpellFilterButton
                key={text}
                text={text}
                onClick={() => onClick(text)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
