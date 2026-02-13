import { TextArea } from "@/components/Base/Form/TextArea";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import Modal from "../../Modal";

interface Props {
  readonly title: string;
  readonly text: BuilderEquipmentText["otherPossessions"];
  readonly showPossessionsModal: boolean;
  readonly setPossessionsModal: (val: boolean) => void;
}

function PossessionsModal({
  title,
  text,
  showPossessionsModal,
  setPossessionsModal,
}: Props) {
  const handleUpdatePossessions = () => {};

  return (
    <Modal
      title={title}
      buttonsText={text.buttons}
      showModal={showPossessionsModal}
      setShowModal={setPossessionsModal}
      onApplyChange={handleUpdatePossessions}
    >
      <div>
        <TextArea
          label={text.personalPossessions.sectionTitle}
          rows={1}
          placeholder={text.textAreaPlaceHolder(text.personalPossessions.sectionTitle)}
          name={`inventory.possessions`}
        />
      </div>
    </Modal>
  );
}
export default PossessionsModal;
