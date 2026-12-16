import BigFrame from "@/assets/frame/BigFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterNotesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterNotesText";
import { useState } from "react";
import { Character, CharacterNotes as Notes } from "~dtos/dto/character-dto";
import CharacterNotesSection from "./CharacterNotesSection";
import CharacterNotesTabs from "./CharacterNotesTabs";

interface Props {
  readonly character: Character;
  readonly text: CharacterNotesText;
}

export default function CharacterNotes({ character, text }: Props) {
  const [selectedTab, setSelectedTab] = useState<string>("all");
  const { isMediumSize } = useScreenSize();

  return (
    <div className="flex min-h-0 flex-col bg-transparent p-3 md:p-5 lg:p-0">
      {isMediumSize && (
        <div className="absolute inset-0 overflow-hidden">
          <BigFrame className="size-full" />
        </div>
      )}
      <div className="relative">
        {isMediumSize && (
          <div className="py-2.5 text-center font-roboto-condensed text-sm font-bold uppercase">
            <span className="relative">{text.notes}</span>
          </div>
        )}
        <CharacterNotesTabs
          tabs={Object.keys(character.notes)}
          tabsText={text}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
        <div className="overflow-y-auto px-1">
          {Object.keys(character.notes).map(
            (noteSection) =>
              (selectedTab === "all" || selectedTab === noteSection) && (
                <CharacterNotesSection
                  characterId={character.id}
                  key={noteSection}
                  noteSection={noteSection as keyof Notes}
                  notes={character.notes}
                  text={text}
                />
              ),
          )}
        </div>
      </div>
    </div>
  );
}
