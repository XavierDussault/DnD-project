import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import ClassModalDescription from "./ClassModalDescription";
import ClassFeaturesList from "../../ClassFeaturesList";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import Modal from "../../../Modal";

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
  return (
    <Modal
      title={text.title}
      buttonsText={text.buttons}
      showModal={showChooseClassModal}
      setShowModal={setShowChooseClassModal}
      onApplyChange={onChooseClass}
      onCloseAction={() => setSelectedClass(undefined)}
    >
      <div className=" max-h-[550px] overflow-y-auto left-0 bg-white p-5">
        <div>
          <ClassModalDescription
            text={text.description}
            classNames={classNames}
            characterClass={characterClass}
            lang={lang}
          />
          <ClassFeaturesList
            classFeatures={characterClass?.features}
            lang={lang}
            featuresText={text.features}
          />
        </div>
      </div>
    </Modal>
  );
}

export default ClassDetailModal;
