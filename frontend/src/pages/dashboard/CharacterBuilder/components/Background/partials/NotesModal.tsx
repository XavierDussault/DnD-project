import { TextArea } from "@/components/Base/Form/TextArea";
import { useFormContext } from "@/hooks/useFormContext";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import NoteText from "@/locales/interfaces/CharacterBuilder/Background/NoteText";
import useCharacterBackground from "@/pages/dashboard/Characters/hooks/useCharacterBackground";
import { toastSuccess } from "@/utils/notification";
import { Character, CharacterUpdatable } from "~dtos/dto/character-dto";
import Modal from "../../Modal";

interface Props {
  readonly title: string;
  readonly sectionKey: keyof NoteText;
  readonly text: BuilderBackgroundText;
  readonly character: Character;
  readonly showNotesModal: boolean;
  readonly setNotesModal: (val: boolean) => void;
}

export default function NotesModal({
  title,
  sectionKey,
  text,
  character,
  showNotesModal,
  setNotesModal,
}: Props) {
  const { updateNotes } = useCharacterBackground(character.id);
  const { getValues } = useFormContext<CharacterUpdatable>();

  const handleUpdateNotes = () => {
    updateNotes(
      {
        [sectionKey]: getValues().notes?.[sectionKey]?.trim(),
      },
      { onSuccess: () => toastSuccess(text.notesUpdated) },
    );
  };

  return (
    <Modal
      title={title}
      buttonsText={text.buttons}
      showModal={showNotesModal}
      setShowModal={setNotesModal}
      onApplyChange={handleUpdateNotes}
    >
      <div>
        <TextArea
          label={text.notes[sectionKey]}
          rows={1}
          placeholder={text.textAreaPlaceHolder(text.notes[sectionKey])}
          name={`notes.${sectionKey}`}
        />
        <div className="box-border">
          <div className="text-sm leading-4">
            <div className="mt-5">{text.notesDescriptions[sectionKey]}</div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
