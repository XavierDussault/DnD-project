import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import { Character } from "~dtos/dto/character-dto";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { SpeciesFeature as Feature } from "~dtos/types/species.type";
import SpeciesFeature from "./SpeciesFeature";
import { recalculateSpeciesOptions } from "./utils/speciesOptionsUtils";

interface Props {
  readonly character?: Character;
  readonly speciesFeatures?: Feature[];
  readonly lang: string;
  readonly modalText: SpecieModalText;
  readonly speciesText: SpeciesNameText;
  readonly canChoose?: boolean;
  readonly characterSpecies?: SpeciesName;
  readonly displaySpeciesName?: boolean;
}

function SpeciesFeaturesList({
  character,
  speciesFeatures = [],
  lang,
  modalText,
  speciesText,
  canChoose = false,
  characterSpecies = undefined,
  displaySpeciesName = false,
}: Props) {
  return (
    character &&
    speciesFeatures.map((feat) => {
      const recalculatedOptions = recalculateSpeciesOptions(
        character,
        feat.name,
        feat.options,
      );

      return (
        <SpeciesFeature
          character={character}
          key={speciesFeatures.indexOf(feat)}
          feature={feat}
          lang={lang}
          featuresText={modalText.features}
          speciesText={speciesText}
          optionsGroup={canChoose ? recalculatedOptions : []}
          characterSpecies={characterSpecies}
          displaySpeciesName={displaySpeciesName}
        />
      );
    })
  );
}
export default SpeciesFeaturesList;
