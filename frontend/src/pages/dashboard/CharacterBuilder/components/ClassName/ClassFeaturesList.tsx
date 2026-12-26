import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { Feature } from "~dtos/types/character-class.type";
import ClassFeature from "./ClassFeature";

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
