import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import SpecieModalDescription from "./SpecieModalDescription";
import Modal from "../../../Modal";
import SpeciesFeaturesList from "../../SpeciesFeaturesList";
import { SpecieCore } from "~dtos/constants/species/species";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";

interface Props {
  readonly characterSpecie?: SpecieCore;
  readonly showChooseSpecieModal: boolean;
  readonly setShowChooseSpecieModal: (val: boolean) => void;
  readonly text: ClassModalText;
  readonly species: SpeciesNameText;
  readonly setSelectedSpecie: (val: SpecieCore | undefined) => void;
  readonly onChooseSpecie: () => void;
  readonly lang: string;
}

function SpecieDetailModal({
  characterSpecie = undefined,
  showChooseSpecieModal,
  setShowChooseSpecieModal,
  text,
  species,
  setSelectedSpecie,
  onChooseSpecie,
  lang,
}: Props) {
  return (
    <Modal
      title={text.title}
      buttonsText={text.buttons}
      showModal={showChooseSpecieModal}
      setShowModal={setShowChooseSpecieModal}
      onApplyChange={onChooseSpecie}
      onCloseAction={() => setSelectedSpecie(undefined)}
    >
      <div>
        <SpecieModalDescription
          text={text.description}
          species={species}
          characterSpecie={characterSpecie}
          lang={lang}
        />
        <SpeciesFeaturesList
          speciesFeature={characterSpecie?.features}
          lang={lang}
          featuresText={text.features}
        />
      </div>
    </Modal>
  );
}

export default SpecieDetailModal;
