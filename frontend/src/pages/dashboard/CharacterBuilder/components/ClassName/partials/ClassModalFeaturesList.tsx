import { ClassFeature, Feature } from "~dtos/constants/classes/character-class";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import ClassModalFeature from "./ClassModal/ClassModalFeature";

interface Props {
  readonly classFeatures?: ClassFeature[];
  readonly lang: string;
  readonly featuresText: ClassModalText["features"];
}

function ClassModalFeaturesList({ classFeatures, lang, featuresText }: Props) {
  const mapAndSortClassFeatures: (featuresList: ClassFeature[]) => Feature[] = (
    featuresList: ClassFeature[],
  ) => {
    const features: Feature[] = featuresList
      ? featuresList.flatMap((cf) =>
          cf.levels.map((level) => ({
            name: cf.name,
            descriptionFr: cf.descriptionFr,
            descriptionEn: cf.descriptionEn,
            level,
          })),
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
      featureText={featuresText.feats[feat.name]}
      levelText={featuresText.level}
    />
  ));
}
export default ClassModalFeaturesList;
