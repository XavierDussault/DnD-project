import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import ModalSectionPreview from "../../ModalSectionPreview";
import NotesModal from "./NotesModal";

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
    <ModalSectionPreview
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
    </ModalSectionPreview>
  );
}
export default NotesSection;
