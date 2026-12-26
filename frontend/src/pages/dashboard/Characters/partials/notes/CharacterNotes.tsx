import CharacterNotesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterNotesText";
import { Character, CharacterNotes as Notes } from "~dtos/dto/character-dto";
import SummarySection from "../summary/SummarySection";
import SummarySubSectionContainer from "../summary/SummarySubSectionContainer";
import SummaryTabs from "../summary/SummaryTabs";
import useSummaryTabs from "../summary/useSummaryTabs";
import CharacterNotesSection from "./CharacterNotesSection";

interface Props {
  readonly character: Character;
  readonly text: CharacterNotesText;
}

export default function CharacterNotes({ character, text }: Props) {
  const noteSections = Object.keys(character.notes) as (keyof Notes)[];
  const { selectedTab, setSelectedTab, isTabVisible } =
    useSummaryTabs<keyof Notes>();

  return (
    <SummarySection title={text.notes}>
      <>
        <SummaryTabs
          tabs={noteSections.map((key) => ({
            key,
            label: text.noteSections[key],
          }))}
          allLabel={text.all}
          selectedTab={selectedTab}
          onTabSelected={setSelectedTab}
        />
        <SummarySubSectionContainer>
          {noteSections.filter(isTabVisible).map((noteSection) => (
            <CharacterNotesSection
              character={character}
              key={noteSection}
              noteSection={noteSection}
              notes={character.notes}
              text={text}
            />
          ))}
        </SummarySubSectionContainer>
      </>
    </SummarySection>
  );
}
