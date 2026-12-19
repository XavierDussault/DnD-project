import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import SummarySection from "../summary/SummarySection";
import SummarySubSectionContainer from "../summary/SummarySubSectionContainer";
import BackgroundSection from "./BackgroundSection";
import CharacterAppearanceSection from "./CharacterAppearanceSection";
import CharacterBackgroundTabs from "./CharacterBackgroundTabs";
import CharacterCharacteristics from "./CharacterCharacteristics";

interface Props {
  readonly character: Character;
  readonly text: CharacterBackgroundText;
  readonly lang: string;
}

export default function CharacterBackground({ character, text, lang }: Props) {
  const [selectedTab, setSelectedTab] = useState<string>("all");

  return (
    <SummarySection title={text.background}>
      <CharacterBackgroundTabs
        tabs={Object.keys(text.sections)}
        tabsText={text}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />
      <SummarySubSectionContainer>
        <>
          {(selectedTab === "all" || selectedTab === "background") && (
            <BackgroundSection
              title={text.sections.background}
              character={character}
              text={text.backgroundSection}
              lang={lang}
            />
          )}
          {(selectedTab === "all" || selectedTab === "characteristics") && (
            <CharacterCharacteristics
              character={character}
              title={text.sections.characteristics}
              text={text.characteristicsSection}
              lang={lang}
            />
          )}
          {(selectedTab === "all" || selectedTab === "appearance") && (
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
