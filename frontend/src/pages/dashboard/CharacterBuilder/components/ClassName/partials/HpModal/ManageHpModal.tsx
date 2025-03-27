import { Dialog as HeadlessDialog, Transition } from "@headlessui/react";
import { Fragment } from "react/jsx-runtime";
import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import ModalHeader from "@/components/Modal/ModalHeader";
import ModalButtons from "@/components/Modal/ModalButtons";
import { Character, HealthPoints } from "~dtos/dto/character-dto";
import { getMaxHitPoints } from "@/pages/dashboard/Characters/utils/utils";
import HpModalForm from "./HpModalForm";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import HpModalDescription from "./HpModalDescription";
import Paragraph from "../../../Paragraph";
import { useFormContext } from "react-hook-form";
import { useState } from "react";

interface Props {
  readonly character?: Character;
  readonly showManageHpModal: boolean;
  readonly setShowManageHpModal: (val: boolean) => void;
  readonly text: ManageHpModalText;
  readonly onApplyHpChange: (healthPoints: HealthPoints) => void;
  readonly classNames: CharacterClassText;
}

function ManageHpModal({
  character,
  showManageHpModal,
  setShowManageHpModal,
  text,
  onApplyHpChange,
  classNames,
}: Props) {
  const { reset } = useFormContext();

  const onModalClose = () => {
    setShowManageHpModal(false);
    reset(undefined);
  };

  const [characterValues, setCharacterValues] = useState(character);

  function onValueChanged(newCharacterValues: Character) {
    setCharacterValues(newCharacterValues);
  }

  return (
    <Transition appear show={showManageHpModal} as={Fragment}>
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
                      <div className="mb-[15px] text-center">
                        <div className="text-[#aaa] text-[10px] uppercase">
                          {text.maxHitPoints}
                        </div>
                        <div className="text-4xl leading-none font-bold">
                          {getMaxHitPoints(characterValues)}
                        </div>
                      </div>
                      <HpModalForm
                        text={text.form}
                        character={characterValues}
                        onValueChanged={onValueChanged}
                      />
                      <HpModalDescription
                        text={text.description}
                        character={character}
                        classNames={classNames}
                      />
                      <div>
                        {text.explanation.paragraphs.map((paragraph) => (
                          <Paragraph
                            key={paragraph.content[0]?.length}
                            paragraph={paragraph}
                          ></Paragraph>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <ModalButtons
                  onClose={onModalClose}
                  onConfirm={() => {
                    onApplyHpChange(
                      characterValues?.healthPoints ?? { rolledHp: 1 },
                    );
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
export default ManageHpModal;
