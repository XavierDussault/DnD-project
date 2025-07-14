import { SpecieCore, SpeciesFeature } from "~dtos/constants/species/species";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import Paragraph from "../../../Paragraph";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import { SpeciesName } from "~dtos/enums/species/species-name";
import SpeciesFeatureNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesFeatureNameText";

interface Props {
  readonly characterSpecie?: SpecieCore;
  readonly text: SpecieModalText["description"];
  readonly species: SpeciesNameText;
  readonly speciesDescriptions: ExplanationSectionText[];
  readonly speciesFeatures: SpeciesFeature[];
  readonly speciesFeatureNames: SpeciesFeatureNameText;
}

function SpecieModalDescription({
  characterSpecie = undefined,
  text,
  species,
  speciesDescriptions,
  speciesFeatures,
  speciesFeatureNames,
}: Props) {
  const tanslatedSpecieName =
    species[characterSpecie?.name ?? SpeciesName.HUMAN];

  return (
    <div>
      <div className="float-right mb-[10px] ml-[10px]">
        <div>
          <img
            className="size-[100px] rounded-[3px]"
            src={characterSpecie?.image ?? ""}
            alt={characterSpecie?.name}
          />
        </div>
      </div>
      <div className="mb-[15px] mt-0 text-left font-roboto text-2xl leading-[1.2]">
        {tanslatedSpecieName}
      </div>
      <div>
        {speciesDescriptions.map(
          (description) =>
            description?.paragraphs.map((paragraph) => (
              <Paragraph
                key={`species-desc-${speciesDescriptions.indexOf(
                  description,
                )}-${description.paragraphs.indexOf(paragraph)}`}
                paragraph={paragraph}
              />
            )),
        )}
      </div>
      <div>
        <p className="text-sm font-bold">
          {`${text.traits(tanslatedSpecieName)}: `}
          <span className="font-normal">
            {speciesFeatures
              .map((feat) => speciesFeatureNames[feat.name])
              .join(", ")}
          </span>
        </p>
      </div>
    </div>
  );
}
export default SpecieModalDescription;
