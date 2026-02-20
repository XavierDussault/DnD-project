import { useState } from "react";
import Lucide from "@/components/Base/Lucide";
import { Specie, SpecieCore } from "~dtos/constants/species/species";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import SpeciesOptions from "./SpeciesOptions";

interface Props {
  readonly speciesList: Specie[];
  readonly title: string;
  readonly setSelectedSpecie: (val: SpecieCore | Specie) => void;
}

function SpeciesList({ speciesList, title, setSelectedSpecie }: Props) {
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

      <div
        className={`relative px-4 transition-all duration-500 ${
          isOpen
            ? "max-h-500 overflow-auto pb-4"
            : "max-h-0 overflow-hidden pb-0"
        }`}
      >
        <div className="flex flex-col gap-2">
          {speciesList.map((specie) => (
            <SpeciesOptions
              key={`${specie.name}.${specie.edition}`}
              specie={specie}
              setSelectedSpecie={setSelectedSpecie}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
export default SpeciesList;
