import Lucide from "@/components/Base/Lucide";
import SpellFilterButton from "./SpellFilterButton";
import { useState } from "react";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import FormLabel from "@/components/Base/Form/FormLabel";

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
    <div className="my-2.5 mx-0">
      <div className="bg-none border-none shadow-none m-0 rounded-sm overflow-hidden transition-[height] duration-[0.3s]">
        <summary
          tabIndex={0}
          role="switch"
          aria-checked={isOpen}
          className="xs:text-[15px] items-center bg-transparent border-transparent cursor-pointer flex text-[13px] font-medium gap-2 list-none text-left select-none w-full"
          onClick={handleEvents}
          onKeyDown={(e) => handleKeyboardEvent(e, handleEvents)}
        >
          <div className="items-center flex gap-2 w-full">
            <div>
              <FormLabel> {labelText}</FormLabel>
            </div>
            <div className="ml-auto" />
            <Lucide
              icon="ChevronDown"
              strokeWidth={2}
              className={`m-0 cursor-pointer text-[#374045] transition-all duration-300 ${
                !isOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        </summary>
        <div
          className={`p-0 relative transition-all duration-500 ${
            isOpen ? "max-h-[300px]" : "max-h-0"
          }`}
        >
          <div className="flex flex-wrap mt-1">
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
