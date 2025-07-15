import { useState } from "react";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import ToggableHeader from "./ToggableHeader";
import { Character, CharacterNotes } from "~dtos/dto/character-dto";
import NotesSection from "./NotesSection";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly character: Character;
}

function Notes({ text, character }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <ToggableHeader
        title={text.notes.title}
        isOpen={isOpen}
        onOpen={(value) => setIsOpen(value)}
        subtitles={[
          text.notes.organizations,
          text.notes.allies,
          text.notes.enemies,
          text.notes.backstory,
          text.notes.other,
        ]}
      />
      {isOpen && (
        <div className="relative top-[-10px] mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
          {Object.entries(
            character.notes ??
              ({
                allies: "",
                backstory: "",
                enemies: "",
                organizations: "",
                other: "",
              } as CharacterNotes),
          ).map(([key]) => (
            <NotesSection
              text={text}
              key={key}
              sectionKey={
                key as
                  | "organizations"
                  | "allies"
                  | "enemies"
                  | "backstory"
                  | "other"
              }
              character={character}
            />
          ))}
        </div>
      )}
    </div>
  );
}
export default Notes;
