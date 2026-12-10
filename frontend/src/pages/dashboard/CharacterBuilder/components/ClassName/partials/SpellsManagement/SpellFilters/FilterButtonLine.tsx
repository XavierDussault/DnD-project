import FormLabel from "@/components/Base/Form/FormLabel";
import Lucide from "@/components/Base/Lucide";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { useState } from "react";
import SpellFilterButton from "./SpellFilterButton";

interface Props {
  readonly labelText: string;
  readonly buttonTexts: string[];
  readonly onClick: (value: string) => void;
  readonly mode?: DisplayMode;
}

export default function FilterButtonLine({
  labelText,
  buttonTexts,
  onClick,
  mode = DisplayMode.REGULAR,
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
          className={clsx(
            "flex w-full cursor-pointer select-none list-none items-center gap-2 border-transparent bg-transparent text-left text-sm",
            mode === DisplayMode.REGULAR && "font-medium xs:text-[15px]",
          )}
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
              className={clsx(
                "m-0 cursor-pointer transition-all duration-300",
                isOpen ? "" : "rotate-180",
              )}
              size={mode === DisplayMode.REGULAR ? 24 : 18}
              color="#a2acb2"
            />
          </div>
        </summary>
        <div
          className={clsx(
            "relative p-0 transition-all duration-300",
            isOpen ? "max-h-75" : "max-h-0",
          )}
        >
          <div className="mt-1 flex flex-wrap">
            {buttonTexts.map((text) => (
              <SpellFilterButton
                key={text}
                text={text}
                onClick={() => onClick(text)}
                mode={mode}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
