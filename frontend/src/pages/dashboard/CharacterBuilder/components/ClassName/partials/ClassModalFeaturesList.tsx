import { ClassFeature, Feature } from "~dtos/constants/classes/character-class";
import ClassModalFeature from "./ClassModalFeature";
import CharacterFeatureText from "@/locales/interfaces/Character/CharacterFeatureText";

interface Props {
  readonly classFeatures?: ClassFeature[];
  readonly lang: string;
  readonly featuresText: CharacterFeatureText;
}

function ClassModalFeaturesList({ classFeatures, lang, featuresText }: Props) {
  const mapAndSortClassFeatures: (featuresList: ClassFeature[]) => Feature[] = (
    featuresList: ClassFeature[]
  ) => {
    const features: Feature[] = featuresList
      ? featuresList.flatMap((cf) =>
          cf.levels.map((level) => ({
            name: cf.name,
            descriptionFr: cf.descriptionFr,
            descriptionEn: cf.descriptionEn,
            level,
          }))
        )
      : [];

    features.sort((a, b) => {
      return a.level === b.level
        ? a.name.localeCompare(b.name)
        : a.level - b.level;
    });

    return features;
  };
  return mapAndSortClassFeatures(classFeatures ?? []).map((feat) => (
    <ClassModalFeature
      key={`${feat.level}.${feat.name}`}
      feature={feat}
      lang={lang}
      featureText={featuresText[feat.name]}
    />
  ));
}
export default ClassModalFeaturesList;
