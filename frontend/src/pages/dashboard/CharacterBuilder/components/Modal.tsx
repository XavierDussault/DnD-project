import { Fragment } from "react/jsx-runtime";
import { Dialog as HeadlessDialog, Transition } from "@headlessui/react";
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
  readonly children?: JSX.Element | JSX.Element[];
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
          <div className="my-2 flex justify-center sm:mt-28">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-50"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <HeadlessDialog.Panel className="relative mx-auto w-[95%] transition-transform overflow-hidden rounded-md sm:w-[500px] lg:w-[500px]">
                <ModalHeader title={title} onClose={onModalClose} />
                <div className=" max-h-[550px] overflow-y-auto left-0 bg-white p-5">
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
              </HeadlessDialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </HeadlessDialog>
    </Transition>
  );
}

export default Modal;
