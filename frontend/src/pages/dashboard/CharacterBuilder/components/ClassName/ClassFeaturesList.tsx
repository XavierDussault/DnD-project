import { ClassFeature as Feature } from "~dtos/constants/classes/character-class";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { mapAndSortClassFeatures } from "./utils/classUtils";
import ClassFeature from "./ClassFeature";

interface Props {
  readonly classFeatures?: Feature[];
  readonly lang: string;
  readonly featuresText: ClassModalText["features"];
}

function ClassFeaturesList({ classFeatures, lang, featuresText }: Props) {
  return mapAndSortClassFeatures(classFeatures ?? []).map((feat) => (
    <ClassFeature
      key={`${feat.level}.${feat.name}`}
      feature={feat}
      lang={lang}
      text={featuresText}
    />
  ));
}
export default ClassFeaturesList;
