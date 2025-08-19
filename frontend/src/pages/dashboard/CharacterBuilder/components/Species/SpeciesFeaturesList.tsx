import { SpeciesFeature as Feature } from "~dtos/constants/species/species";
import SpeciesFeature from "./SpeciesFeature";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import { recalculateSpeciesOptions } from "./utils/speciesOptionsUtils";
import { Character } from "~dtos/dto/character-dto";
import { SpeciesName } from "~dtos/enums/species/species-name";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";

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
  character = undefined,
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
