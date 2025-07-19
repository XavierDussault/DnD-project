import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import ClassFeature from "./ClassFeature";
import { Feature } from "~dtos/constants/classes/character-class";

interface Props {
  readonly classFeatures?: Feature[];
  readonly lang: string;
  readonly featuresText: ClassModalText["features"];
}

function ClassFeaturesList({ classFeatures = [], lang, featuresText }: Props) {
  return classFeatures.map((feat) => (
    <ClassFeature
      key={`${feat.level}.${feat.name}`}
      feature={feat}
      lang={lang}
      text={featuresText}
    />
  ));
}
export default ClassFeaturesList;
