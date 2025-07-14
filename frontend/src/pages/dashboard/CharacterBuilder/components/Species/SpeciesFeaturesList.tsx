import { SpeciesFeature as Feature } from "~dtos/constants/species/species";
import SpeciesFeature from "./SpeciesFeature";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import { recalculateSpeciesOptions } from "./utils/speciesOptionsUtils";
import { Character } from "~dtos/dto/character-dto";

interface Props {
  readonly character?: Character;
  readonly speciesFeatures?: Feature[];
  readonly lang: string;
  readonly featuresText: SpecieModalText["features"];
  readonly canChoose?: boolean;
}

function SpeciesFeaturesList({
  character = undefined,
  speciesFeatures = [],
  lang,
  featuresText,
  canChoose = false,
}: Props) {
  return (
    character &&
    speciesFeatures.map((feat) => {
      const recalculatedOptions = recalculateSpeciesOptions(
        character,
        feat.name,
        feat.options,
      );

      console.log(feat.options, recalculatedOptions);

      return (
        <SpeciesFeature
          key={speciesFeatures.indexOf(feat)}
          feature={feat}
          lang={lang}
          text={featuresText}
          optionsGroup={canChoose ? recalculatedOptions : []}
        />
      );
    })
  );
}
export default SpeciesFeaturesList;
