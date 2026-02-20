import {  Fragment, ReactNode } from "react";
import { DialogPanel, Dialog as HeadlessDialog, Transition, TransitionChild } from "@headlessui/react";
import ModalButtons from "@/components/Modal/ModalButtons";
import ModalHeader from "@/components/Modal/ModalHeader";
import { useFormContext } from "@/hooks/useFormContext";

interface Props {
  readonly title: string;
  readonly buttonsText: { cancelButton: string; confirmButton: string };
  readonly showModal: boolean;
  readonly setShowModal: (val: boolean) => void;
  readonly onApplyChange: () => void;
  readonly onCloseAction?: () => void;
  readonly children?: ReactNode;
}

function Modal({
  showModal,
  setShowModal,
  title,
  buttonsText,
  onApplyChange,
  onCloseAction,
  children = undefined,
}: Props) {
  const { resetField } = useFormContext();

  const onModalClose = () => {
    setShowModal(false);
    if (onCloseAction !== undefined) {
      onCloseAction();
    }
    resetField("setLevel");
    resetField("setXP");
    resetField("changeXp");
  };

  return (
    <Transition appear show={showModal} as={Fragment}>
      <HeadlessDialog
        as="div"
        className="z-60 relative"
        onClose={onModalClose}
      >
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-50"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="bg-linear-to-b backdrop-blur-xs fixed inset-0 from-theme-1/50 to-black/50" />
        </TransitionChild>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="my-2 flex justify-center sm:mt-28">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-50"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="sm:w-125 lg:w-125 relative mx-auto w-[95%] overflow-hidden rounded-md transition-transform">
                <ModalHeader title={title} onClose={onModalClose} />
                <div className=" max-h-137.5 left-0 overflow-y-auto bg-white p-5">
                  {children}
                </div>
                <ModalButtons
                  onClose={onModalClose}
                  onConfirm={() => {
                    onApplyChange();
                    onModalClose();
                  }}
                  text={buttonsText}
                />
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </HeadlessDialog>
    </Transition>
  );
}

export default Modal;
