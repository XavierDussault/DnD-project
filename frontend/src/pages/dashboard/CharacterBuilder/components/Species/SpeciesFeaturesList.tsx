import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { SpeciesFeature as Feature } from "~dtos/constants/species/species";
import SpeciesFeature from "./SpeciesFeature";

interface Props {
  readonly speciesFeature?: Feature[];
  readonly lang: string;
  readonly featuresText: ClassModalText["features"];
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
