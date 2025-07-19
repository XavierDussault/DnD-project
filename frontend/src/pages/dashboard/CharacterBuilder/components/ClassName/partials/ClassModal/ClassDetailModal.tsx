import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import ClassModalDescription from "./ClassModalDescription";
import ClassFeaturesList from "../../ClassFeaturesList";
import Modal from "../../../Modal";
import {
  buildHpFeature,
  buildProficiencyFeature,
  mapAndSortClassFeatures,
} from "../../utils/classUtils";

interface Props {
  readonly characterClass?: CharacterClass;
  readonly showChooseClassModal: boolean;
  readonly setShowChooseClassModal: (val: boolean) => void;
  readonly text: ClassModalText;
  readonly setSelectedClass: (val: CharacterClass | undefined) => void;
  readonly onChooseClass: () => void;
  readonly lang: string;
}

function ClassDetailModal({
  characterClass = undefined,
  showChooseClassModal,
  setShowChooseClassModal,
  text,
  setSelectedClass,
  onChooseClass,
  lang,
}: Props) {
  const hpfeature = buildHpFeature(text.classNames, characterClass);
  const proficiencyfeature = buildProficiencyFeature(
    text.proficiencies,
    lang,
    characterClass,
  );
  return (
    <Modal
      title={text.title}
      buttonsText={text.buttons}
      showModal={showChooseClassModal}
      setShowModal={setShowChooseClassModal}
      onApplyChange={onChooseClass}
      onCloseAction={() => setSelectedClass(undefined)}
    >
      <div>
        <ClassModalDescription
          text={text.description}
          classNames={text.classNames}
          characterClass={characterClass}
          lang={lang}
        />
        <ClassFeaturesList
          classFeatures={[
            hpfeature,
            proficiencyfeature,
            ...mapAndSortClassFeatures(characterClass?.features ?? []),
          ].filter((feature) => feature !== undefined)}
          lang={lang}
          featuresText={text.features}
        />
      </div>
    </Modal>
  );
}

export default ClassDetailModal;
