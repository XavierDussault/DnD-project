import { useState } from "react";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { Character } from "~dtos/dto/character-dto";
import NotesModal from "./NotesModal";
import BackgroundModalSectionPreview from "./BackgroundModalSectionPreview";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly sectionKey:
    | "organizations"
    | "allies"
    | "enemies"
    | "backstory"
    | "other";
  readonly character: Character;
}

function NotesSection({ text, sectionKey, character }: Props) {
  const [showNotesModal, setShowNotesModal] = useState(false);

  return (
    <BackgroundModalSectionPreview
      text={text}
      section={text.notes[sectionKey]}
      setShowCharacteristicModal={setShowNotesModal}
      contentPreview={character.notes[sectionKey]}
    >
      <NotesModal
        title={character.notes[sectionKey] ? text.edit : text.add}
        sectionKey={sectionKey}
        text={text}
        character={character}
        showNotesModal={showNotesModal}
        setNotesModal={setShowNotesModal}
      />
    </BackgroundModalSectionPreview>
  );
}
export default NotesSection;
