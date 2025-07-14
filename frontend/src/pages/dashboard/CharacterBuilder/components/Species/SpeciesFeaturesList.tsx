import { SpeciesFeature as Feature } from "~dtos/constants/species/species";
import SpeciesFeature from "./SpeciesFeature";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";

interface Props {
  readonly speciesFeature?: Feature[];
  readonly lang: string;
  readonly featuresText: SpecieModalText["features"];
}

function SpeciesFeaturesList({
  speciesFeature = [],
  lang,
  featuresText,
}: Props) {
  return speciesFeature.map((feat) => (
    <SpeciesFeature
      key={feat.name}
      feature={feat}
      lang={lang}
      text={featuresText}
    />
  ));
}
export default SpeciesFeaturesList;
