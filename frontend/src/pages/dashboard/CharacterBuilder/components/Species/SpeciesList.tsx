import SpeciesButton from "./SpeciesButton";
import { useState } from "react";
import Lucide from "@/components/Base/Lucide";
import { Specie, SpecieCore } from "~dtos/constants/species/species";
import SpeciesButtons from "./SpeciesButtons";
import { handleKeyboardEvent } from "@/utils/eventHelper";

interface Props {
  readonly speciesList: Specie[];
  readonly title: string;
  readonly setSelectedSpecie: (val: SpecieCore) => void;
}

function SpeciesList({ speciesList, title, setSelectedSpecie }: Props) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b border-b-[#dcdfe1] rounded-none mb-0">
      <div
        className="items-center bg-transparent border-transparent cursor-pointer flex font-medium gap-2 justify-start list-none text-left select-none w-full p-4"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        role="switch"
        aria-checked={isOpen}
        tabIndex={0}
        onKeyDown={(e) => handleKeyboardEvent(e, () => setIsOpen(!isOpen))}
      >
        <div>
          <h3 className="text-2xl m-0 font-bold">{title}</h3>
        </div>
        <Lucide
          icon="ChevronDown"
          strokeWidth={2}
          size={28}
          className={`m-0 cursor-pointer text-[#374045] transition-all duration-300 ${
            !isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {isOpen && (
        <div className="relative px-4 pb-4 transition-[height] duration-300">
          <div className="flex flex-col gap-1">
            {speciesList.map((specie) => {
              return (
                <div>
                  <SpeciesButton
                    key={`${specie.name} ${specie.edition}`}
                    specie={specie}
                    onClick={() => setSelectedSpecie(specie)}
                    isParent={specie.subSpecies.length > 0}
                  />
                  {specie.subSpecies.length > 0 && (
                    <SpeciesButtons
                      setSelectedSpecie={() => setSelectedSpecie(specie)}
                      speciesList={specie.subSpecies}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
export default SpeciesList;
