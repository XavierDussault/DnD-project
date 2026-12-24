import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import SummarySection from "../summary/SummarySection";
import SummarySubSectionContainer from "../summary/SummarySubSectionContainer";
import CharacterClassFeatures from "./CharacterClassFeatures";
import CharacterFeats from "./CharacterFeats";
import CharacterSpeciesFeatures from "./CharacterSpeciesFeatures";
import CharacterFeaturesTabs from "./CharacterFeaturesTabs";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["featuresAndTraits"];
  readonly actionsText: CharacterSheetText["actions"];
  readonly lang: string;
}

export default function CharacterFeatures({
  character,
  equippedItems,
  text,
  actionsText,
  lang,
}: Props) {
  const [selectedTab, setSelectedTab] = useState<string>("all");
  const isSelected = (tab: keyof CharacterFeaturesText["sections"]) =>
    selectedTab === "all" || selectedTab === tab;

  return (
    <SummarySection title={text.featuresAndTraits}>
      <CharacterFeaturesTabs
        tabs={Object.keys(text.sections)}
        tabsText={text}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />
      <SummarySubSectionContainer>
        <>
          {isSelected("classFeatures") && (
            <CharacterClassFeatures
              character={character}
              equippedItems={equippedItems}
              text={text}
              actionsText={actionsText}
              lang={lang}
            />
          )}
          {isSelected("speciesFeatures") && (
            <CharacterSpeciesFeatures
              character={character}
              equippedItems={equippedItems}
              text={text}
              actionsText={actionsText}
              lang={lang}
            />
          )}
          {isSelected("feats") && (
            <CharacterFeats
              character={character}
              text={text}
              actionsText={actionsText}
              equippedItems={equippedItems}
              lang={lang}
            />
          )}
        </>
      </SummarySubSectionContainer>
    </SummarySection>
  );
}
