import { TextArea } from "@/components/Base/Form/TextArea";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/BuilderBackgroundText";
import { Character, CharacterUpdatable } from "~dtos/dto/character-dto";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { useFormContext } from "@/hooks/useFormContext";
import Modal from "../../Modal";

interface Props {
  readonly title: string;
  readonly sectionKey:
    | "organizations"
    | "allies"
    | "enemies"
    | "backstory"
    | "other";
  readonly text: BuilderBackgroundText;
  readonly character: Character;
  readonly showNotesModal: boolean;
  readonly setNotesModal: (val: boolean) => void;
}

function NotesModal({
  title,
  sectionKey,
  text,
  character,
  showNotesModal,
  setNotesModal,
}: Props) {
  const { updateCharacteristics } = useCharacter(character.id);
  const { getValues } = useFormContext<CharacterUpdatable>();

  const handleUpdateNotes = () => {
    updateCharacteristics({
      [sectionKey]: getValues().notes?.[sectionKey]?.trim(),
    });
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
          defaultValue={character.notes[sectionKey]}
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
export default NotesModal;
