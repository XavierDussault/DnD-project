import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { SpecieCore } from "~dtos/constants/species/species";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";

interface Props {
  readonly characterSpecie?: SpecieCore;
  readonly text: ClassModalText["description"];
  readonly species: SpeciesNameText;
  readonly lang: string;
}

function SpecieModalDescription({
  characterSpecie = undefined,
  text,
  species,
  lang,
}: Props) {
  return (
    <div>
      <div className="float-right mb-[10px] ml-[10px]">
        <div>
          <img
            className="size-[100px] rounded-[3px]"
            src={characterSpecie?.image ?? ""}
            alt=""
          />
        </div>
      </div>
      <div className="mb-[15px] mt-0 text-left font-roboto text-2xl leading-[1.2]">
        {species[characterSpecie?.name ?? SpecieName.HUMAN]}
      </div>
      <div>
        <p className="mb-[15px]">
          {lang === "en"
            ? characterSpecie?.descriptionEn
            : characterSpecie?.descriptionFr}
        </p>
      </div>
    </div>
  );
}
export default SpecieModalDescription;
