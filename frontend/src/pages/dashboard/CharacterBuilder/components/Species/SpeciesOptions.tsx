import { useState } from "react";
import SpeciesButton from "./SpeciesButton";
import SpeciesButtons from "./SpeciesButtons";
import { Specie, SpecieCore } from "~dtos/constants/species/species";

interface Props {
  readonly specie: Specie;
  readonly setSelectedSpecie: (val: SpecieCore) => void;
}

export default function SpeciesOptions({ specie, setSelectedSpecie }: Props) {
  const [isSublistOpen, setIsSublistOpen] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <SpeciesButton
        key={`${specie.name} ${specie.edition}`}
        specie={specie}
        onClick={() =>
          specie.subSpecies.length > 0
            ? setIsSublistOpen(!isSublistOpen)
            : setSelectedSpecie(specie)
        }
        isParent={specie.subSpecies.length > 0}
        isParentOpen={isSublistOpen}
        subSpeciesCount={specie.subSpecies.length}
      />
      {specie.subSpecies.length > 0 && isSublistOpen && (
        <SpeciesButtons
          setSelectedSpecie={() => setSelectedSpecie(specie)}
          speciesList={specie.subSpecies}
        />
      )}
    </div>
  );
}
