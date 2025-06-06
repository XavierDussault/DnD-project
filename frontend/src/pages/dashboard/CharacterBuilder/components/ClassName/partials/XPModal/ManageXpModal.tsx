import { Dialog as HeadlessDialog, Transition } from "@headlessui/react";
import { Fragment } from "react/jsx-runtime";
import ModalHeader from "@/components/Modal/ModalHeader";
import ModalButtons from "@/components/Modal/ModalButtons";
import ManageXpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageXpModalText";
import XpModalProgression from "./XpModalProgression";
import XPModalForm from "./XPModalForm";
import { useState } from "react";
import { getCurrentLevel } from "../../utils/classUtils";
import { useFormContext } from "react-hook-form";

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
  const { reset } = useFormContext();

  const onModalClose = () => {
    setShowManageXpModal(false);
    reset({ setLevel: "", setXp: "", changeXp: "" });
  };

  const [newXpTotal, setNewXpTotal] = useState<number>(currentXp);

  const newLevel = getCurrentLevel(newXpTotal);

  return (
    <Transition appear show={showManageXpModal} as={Fragment}>
      <HeadlessDialog
        as="div"
        className="relative z-[60]"
        onClose={onModalClose}
      >
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-50"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gradient-to-b from-theme-1/50 to-black/50 backdrop-blur-sm" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="my-2 flex justify-center sm:mt-40">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-50"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <HeadlessDialog.Panel className="relative mx-auto w-[95%] transition-transform sm:w-[500px] lg:w-[500px]">
                <ModalHeader title={text.title} onClose={onModalClose} />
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
                <ModalButtons
                  onClose={onModalClose}
                  onConfirm={() => {
                    onApplyXpChange(newXpTotal);
                    onModalClose();
                  }}
                  text={text.buttons}
                />
              </HeadlessDialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </HeadlessDialog>
    </Transition>
  );
}
export default ManageXpModal;
