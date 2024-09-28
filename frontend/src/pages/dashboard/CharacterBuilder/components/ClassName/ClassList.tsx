import { CharacterClass } from "~dtos/constants/classes/character-class";
import ClassButton from "./ClassButton";
import { useState } from "react";

interface Props {
  readonly classList: CharacterClass[];
  readonly title: string;
  readonly setSelectedClass: (val: CharacterClass) => void;
}

function ClassList({ classList, title, setSelectedClass }: Props) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b border-b-[#dcdfe1] rounded-none mb-0">
      <div
        className="items-center bg-transparent border-transparent cursor-pointer flex font-medium gap-2 justify-start list-none text-left select-none w-full p-4"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <div>
          <h3 className="text-2xl m-0 font-bold">{title}</h3>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          width="1em"
          height="1em"
          color="currentColor"
          className={`text-[#374045] m-0 w-5 transition-[transform] duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path>
        </svg>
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
