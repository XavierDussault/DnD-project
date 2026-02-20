import { CharacterClass } from "~dtos/constants/classes/character-class";
import ClassButton from "./ClassButton";
import { useState } from "react";
import Lucide from "@/components/Base/Lucide";
import { handleKeyboardEvent } from "@/utils/eventHelper";

interface Props {
  readonly classList: CharacterClass[];
  readonly title: string;
  readonly setSelectedClass: (val: CharacterClass) => void;
}

function ClassList({ classList, title, setSelectedClass }: Props) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="mb-0 rounded-none border-b border-b-[#dcdfe1]">
      <div
        className="flex w-full cursor-pointer select-none list-none items-center justify-start gap-2 border-transparent bg-transparent p-4 text-left font-medium"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        role="switch"
        aria-checked={isOpen}
        tabIndex={0}
        onKeyDown={(e) => handleKeyboardEvent(e, () => setIsOpen(!isOpen))}
      >
        <div>
          <h3 className="m-0 text-2xl font-bold">{title}</h3>
        </div>
        <Lucide
          icon="ChevronDown"
          strokeWidth={2}
          size={28}
          className={`m-0 cursor-pointer text-[#374045] transition-all duration-300 ${
            isOpen ? "" : "rotate-180"
          }`}
        />
      </div>

      {isOpen && (
        <div className="relative px-4 pb-4 transition-[height] duration-300">
          <div className="flex flex-col gap-1">
            {classList.map((characterClass) => {
              return (
                <ClassButton
                  key={`${characterClass.type} ${characterClass.edition}`}
                  characterClass={characterClass}
                  setSelectedClass={setSelectedClass}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
export default ClassList;
