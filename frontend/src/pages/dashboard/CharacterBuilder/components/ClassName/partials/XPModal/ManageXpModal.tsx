import ManageXpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageXpModalText";
import XpModalProgression from "./XpModalProgression";
import XPModalForm from "./XPModalForm";
import { useState } from "react";
import { getCurrentLevel } from "../../utils/classUtils";
import Modal from "../../../Modal";

interface Props {
  readonly currentXp?: number;
  readonly showManageXpModal: boolean;
  readonly setShowManageXpModal: (val: boolean) => void;
  readonly text: ManageXpModalText;
  readonly onApplyXpChange: (xp: number) => void;
}

function ManageXpModal({
  currentXp = 0,
  showManageXpModal,
  setShowManageXpModal,
  text,
  onApplyXpChange,
}: Props) {
  const [newXpTotal, setNewXpTotal] = useState<number>(currentXp);

  const newLevel = getCurrentLevel(newXpTotal);

  return (
    <Modal
      title={text.title}
      buttonsText={text.buttons}
      showModal={showManageXpModal}
      setShowModal={setShowManageXpModal}
      onApplyChange={() => onApplyXpChange(newXpTotal)}
      onCloseAction={() => setNewXpTotal(currentXp)}
    >
      <div className="left-0 max-h-[550px] overflow-y-auto bg-white p-5">
        <div className="inset-0 bottom-[45px] top-[60px] overflow-y-auto">
          <div>
            <XpModalProgression currentXp={currentXp} />
            <XPModalForm
              text={text.form}
              currentXp={currentXp}
              setNewXpTotal={setNewXpTotal}
            />
            <div className="mt-5 border-t border-t-[#f1f1f1] pt-5 text-center font-roboto-condensed text-xl font-bold">
              {text.newTotal(newXpTotal, newLevel)}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
export default ManageXpModal;
