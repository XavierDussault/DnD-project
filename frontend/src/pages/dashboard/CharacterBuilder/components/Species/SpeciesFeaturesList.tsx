import { SpeciesFeature as Feature } from "~dtos/constants/species/species";
import SpeciesFeature from "./SpeciesFeature";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import { recalculateSpeciesOptions } from "./utils/speciesOptionsUtils";
import { Character } from "~dtos/dto/character-dto";
import { SpeciesName } from "~dtos/enums/species/species-name";

interface Props {
  readonly character?: Character;
  readonly speciesFeatures?: Feature[];
  readonly lang: string;
  readonly featuresText: SpecieModalText["features"];
  readonly canChoose?: boolean;
  readonly characterSpecies?: SpeciesName;
}

function SpeciesFeaturesList({
  character = undefined,
  speciesFeatures = [],
  lang,
  featuresText,
  canChoose = false,
  characterSpecies = undefined,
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
          text={featuresText}
          optionsGroup={canChoose ? recalculatedOptions : []}
          characterSpecies={characterSpecies}
        />
      );
    })
  );
}
export default SpeciesFeaturesList;
