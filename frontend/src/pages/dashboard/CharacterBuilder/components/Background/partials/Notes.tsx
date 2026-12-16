import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import NoteText from "@/locales/interfaces/CharacterBuilder/Background/NoteText";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import ToggableBody from "../../ToggableBody";
import ToggableHeader from "../../ToggableHeader";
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
      <ToggableBody isOpen={isOpen}>
        {Object.keys(character.notes).map((key) => (
          <NotesSection
            text={text}
            key={key}
            sectionKey={key as keyof NoteText}
            character={character}
          />
        ))}
      </ToggableBody>
    </div>
  );
}
export default Notes;
