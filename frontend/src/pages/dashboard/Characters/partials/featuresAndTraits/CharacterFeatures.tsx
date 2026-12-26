import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import SummarySection from "../summary/SummarySection";
import SummarySubSectionContainer from "../summary/SummarySubSectionContainer";
import SummaryTabs from "../summary/SummaryTabs";
import useSummaryTabs from "../summary/useSummaryTabs";
import CharacterClassFeatures from "./CharacterClassFeatures";
import CharacterFeats from "./CharacterFeats";
import CharacterSpeciesFeatures from "./CharacterSpeciesFeatures";

const FEATURE_TABS = ["classFeatures", "speciesFeatures", "feats"] as const;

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
  const { selectedTab, setSelectedTab, isTabVisible } =
    useSummaryTabs<(typeof FEATURE_TABS)[number]>();

  return (
    <SummarySection title={text.featuresAndTraits}>
      <SummaryTabs
        tabs={FEATURE_TABS.map((key) => ({ key, label: text.sections[key] }))}
        allLabel={text.all}
        selectedTab={selectedTab}
        onTabSelected={setSelectedTab}
      />
      <SummarySubSectionContainer>
        <>
          {isTabVisible("classFeatures") && (
            <CharacterClassFeatures
              character={character}
              equippedItems={equippedItems}
              text={text}
              actionsText={actionsText}
              lang={lang}
            />
          )}
          {isTabVisible("speciesFeatures") && (
            <CharacterSpeciesFeatures
              character={character}
              equippedItems={equippedItems}
              text={text}
              actionsText={actionsText}
              lang={lang}
            />
          )}
          {isTabVisible("feats") && (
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
