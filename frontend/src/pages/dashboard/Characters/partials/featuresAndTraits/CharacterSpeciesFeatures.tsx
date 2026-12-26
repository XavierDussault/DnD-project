import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { recalculateSpeciesOptions } from "@/pages/dashboard/CharacterBuilder/components/Species/utils/speciesOptionsUtils";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import {
  BackendFeatureOwner,
  getAllFeatureOwners,
} from "~dtos/utils/actionsUtils";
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

function isSpeciesFeatureOwner(
  owner: BackendFeatureOwner,
): owner is Extract<BackendFeatureOwner, { kind: "speciesFeature" }> {
  return owner.kind === "speciesFeature";
}

export default function CharacterSpeciesFeatures({
  character,
  equippedItems,
  text,
  actionsText,
  lang,
}: Props) {
  const features = useMemo(
    () =>
      getAllFeatureOwners(character)
        .filter(isSpeciesFeatureOwner)
        .map(
          (owner): CharacterFeatureItem => ({
            owner,
            feature: owner.feature,
            optionGroups:
              recalculateSpeciesOptions(
                character,
                owner.feature.name,
                owner.feature.options,
              ) ?? [],
            section: "species",
          }),
        ),
    [character],
  );

  if (!features.length) {
    return null;
  }

  return (
    <SummarySubSection sectionTitle={text.sections.speciesFeatures}>
      <CharacterFeatureList
        character={character}
        equippedItems={equippedItems}
        features={features}
        text={text}
        actionsText={actionsText}
        lang={lang}
      />
    </SummarySubSection>
  );
}
