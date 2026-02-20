import SpeciesButton from "./SpeciesButton";
import { SpecieCore } from "~dtos/constants/species/species";

interface Props {
  readonly speciesList: SpecieCore[];
  readonly setSelectedSpecie: (val: SpecieCore) => void;
}

function SpeciesButtons({ speciesList, setSelectedSpecie }: Props) {
  return (
    <div className="mb-3 ml-5 flex flex-col gap-2">
      {speciesList.map((specie) => {
        return (
          <SpeciesButton
            key={`${specie.name} ${specie.edition}`}
            specie={specie}
            onClick={() => setSelectedSpecie(specie)}
          />
        );
      })}
    </div>
  );
}
export default SpeciesButtons;
