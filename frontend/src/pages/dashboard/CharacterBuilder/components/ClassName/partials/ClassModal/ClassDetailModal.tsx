import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { Dialog as HeadlessDialog, Transition } from "@headlessui/react";
import { Fragment } from "react/jsx-runtime";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import ModalHeader from "@/components/Modal/ModalHeader";
import ClassModalDescription from "./ClassModalDescription";
import ClassModalFeaturesList from "./ClassModalFeaturesList";
import ModalButtons from "@/components/Modal/ModalButtons";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";

interface Props {
  readonly characterClass?: CharacterClass;
  readonly showChooseClassModal: boolean;
  readonly setShowChooseClassModal: (val: boolean) => void;
  readonly text: ClassModalText;
  readonly classNames: CharacterClassText;
  readonly setSelectedClass: (val: CharacterClass | undefined) => void;
  readonly onChooseClass: () => void;
  readonly lang: string;
}

function ClassDetailModal({
  characterClass = undefined,
  showChooseClassModal,
  setShowChooseClassModal,
  text,
  classNames,
  setSelectedClass,
  onChooseClass,
  lang,
}: Props) {
  const onModalClose = () => {
    setShowChooseClassModal(false);
    setSelectedClass(undefined);
  };

  return (
    <Transition appear show={showChooseClassModal} as={Fragment}>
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
                <div className=" max-h-[550px] overflow-y-auto left-0 bg-white p-5">
                  <div>
                    <ClassModalDescription
                      text={text.description}
                      classNames={classNames}
                      characterClass={characterClass}
                      lang={lang}
                    />
                    <ClassModalFeaturesList
                      classFeatures={characterClass?.features}
                      lang={lang}
                      featuresText={text.features}
                    />
                  </div>
                </div>
                <ModalButtons
                  onClose={onModalClose}
                  onConfirm={() => {
                    onChooseClass();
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

export default ClassDetailModal;
