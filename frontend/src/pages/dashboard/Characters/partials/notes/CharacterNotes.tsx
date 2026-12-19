import CharacterNotesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterNotesText";
import { useState } from "react";
import { Character, CharacterNotes as Notes } from "~dtos/dto/character-dto";
import SummarySection from "../summary/SummarySection";
import SummarySubSectionContainer from "../summary/SummarySubSectionContainer";
import CharacterNotesSection from "./CharacterNotesSection";
import CharacterNotesTabs from "./CharacterNotesTabs";

interface Props {
  readonly character: Character;
  readonly text: CharacterNotesText;
}

export default function CharacterNotes({ character, text }: Props) {
  const [selectedTab, setSelectedTab] = useState<string>("all");

  return (
    <SummarySection title={text.notes}>
      <>
        <CharacterNotesTabs
          tabs={Object.keys(character.notes)}
          tabsText={text}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
        <SummarySubSectionContainer>
          {Object.keys(character.notes).map(
            (noteSection) =>
              (selectedTab === "all" || selectedTab === noteSection) && (
                <CharacterNotesSection
                  character={character}
                  key={noteSection}
                  noteSection={noteSection as keyof Notes}
                  notes={character.notes}
                  text={text}
                />
              ),
          )}
        </SummarySubSectionContainer>
      </>
    </SummarySection>
  );
}
