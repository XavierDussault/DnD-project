import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import { Character } from "~dtos/dto/character-dto";
import SummarySection from "../summary/SummarySection";
import SummarySubSectionContainer from "../summary/SummarySubSectionContainer";
import SummaryTabs from "../summary/SummaryTabs";
import useSummaryTabs from "../summary/useSummaryTabs";
import BackgroundSection from "./BackgroundSection";
import CharacterAppearanceSection from "./CharacterAppearanceSection";
import CharacterCharacteristics from "./CharacterCharacteristics";

const BACKGROUND_TABS = [
  "background",
  "characteristics",
  "appearance",
] as const;

interface Props {
  readonly character: Character;
  readonly text: CharacterBackgroundText;
  readonly lang: string;
}

export default function CharacterBackground({ character, text, lang }: Props) {
  const { selectedTab, setSelectedTab, isTabVisible } =
    useSummaryTabs<(typeof BACKGROUND_TABS)[number]>();

  return (
    <SummarySection title={text.background}>
      <SummaryTabs
        tabs={BACKGROUND_TABS.map((key) => ({
          key,
          label: text.sections[key],
        }))}
        allLabel={text.all}
        selectedTab={selectedTab}
        onTabSelected={setSelectedTab}
      />
      <SummarySubSectionContainer>
        <>
          {isTabVisible("background") && (
            <BackgroundSection
              title={text.sections.background}
              character={character}
              text={text.backgroundSection}
              lang={lang}
            />
          )}
          {isTabVisible("characteristics") && (
            <CharacterCharacteristics
              character={character}
              title={text.sections.characteristics}
              text={text.characteristicsSection}
              lang={lang}
            />
          )}
          {isTabVisible("appearance") && (
            <CharacterAppearanceSection
              character={character}
              title={text.sections.appearance}
              text={text}
            />
          )}
        </>
      </SummarySubSectionContainer>
    </SummarySection>
  );
}
