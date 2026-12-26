import { TextArea } from "@/components/Base/Form/TextArea";
import { useFormContext } from "@/hooks/useFormContext";
import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { toastSuccess } from "@/utils/notification";
import Modal from "../../Modal";

interface Props {
  readonly title: string;
  readonly text: BuilderEquipmentText["otherPossessions"];
  readonly showPossessionsModal: boolean;
  readonly setPossessionsModal: (val: boolean) => void;
  readonly inventoryId?: string;
}

function PossessionsModal({
  title,
  text,
  showPossessionsModal,
  setPossessionsModal,
  inventoryId = undefined,
}: Props) {
  const { updatePossessions } = useInventory(inventoryId);
  const { getValues } = useFormContext();

  const handleUpdatePossessions = () => {
    const value = getValues(`possessions`);
    updatePossessions(
      { possessions: value },
      {
        onSuccess: () => {
          toastSuccess(text.possessionsUpdated);
        },
      },
    );
  };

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
          placeholder={text.textAreaPlaceHolder(
            text.personalPossessions.sectionTitle,
          )}
          name={`possessions`}
        />
      </div>
    </Modal>
  );
}
export default PossessionsModal;
