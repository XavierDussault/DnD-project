import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { Feature } from "~dtos/types/character-class.type";
import {
  BackendFeatureOwner,
  getAllFeatureOwners,
} from "~dtos/utils/actionsUtils";
import useCharacterClassFeatures from "../../hooks/useCharacterClassFeatures";
import SummarySubSection from "../summary/SummarySubSection";
import CharacterFeatureList, {
  CharacterFeatureItem,
} from "./CharacterFeatureList";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterFeaturesText;
  readonly actionsText: CharacterSheetText["actions"];
  readonly lang: string;
}

function isClassFeatureOwner(
  owner: BackendFeatureOwner,
): owner is Extract<BackendFeatureOwner, { kind: "classFeature" }> {
  return owner.kind === "classFeature";
}

export default function CharacterClassFeatures({
  character,
  equippedItems,
  text,
  actionsText,
  lang,
}: Props) {
  const classFeaturesByClass = useCharacterClassFeatures(character);
  const featureOwners = useMemo(
    () => getAllFeatureOwners(character).filter(isClassFeatureOwner),
    [character],
  );

  return (
    <>
      {[...classFeaturesByClass].map(([className, classFeatures]) => {
        const seenFeatureNames = new Set<Feature["name"]>();
        const displayedFeatures = classFeatures.features.filter((feature) => {
          if (feature.options?.length) {
            return true;
          }

          if (seenFeatureNames.has(feature.name)) {
            return false;
          }
          seenFeatureNames.add(feature.name);
          return true;
        });
        const features: CharacterFeatureItem[] = displayedFeatures.map(
          (feature) => {
            const owner = featureOwners.find(
              (candidate) =>
                candidate.kind === "classFeature" &&
                candidate.characterClassName === className &&
                candidate.feature.name === feature.name &&
                candidate.classLevel.level === feature.level,
            );

            return {
              feature,
              owner: owner ?? {
                feature,
                kind: "classFeature",
                classLevel: classFeatures.classLevel,
                characterClassName: className,
              },
              optionGroups: feature.options ?? [],
              section: "className",
            };
          },
        );

        return (
          <SummarySubSection
            key={`${className}-${classFeatures.classLevel.edition}`}
            sectionTitle={text.sections.classFeatures}
          >
            <>
              <div className="mb-1.25 font-roboto-condensed text-[15px] font-bold text-theme-1">
                {text.features(actionsText.classNames[className])}
              </div>
              <CharacterFeatureList
                character={character}
                equippedItems={equippedItems}
                features={features}
                text={text}
                actionsText={actionsText}
                lang={lang}
              />
            </>
          </SummarySubSection>
        );
      })}
    </>
  );
}
