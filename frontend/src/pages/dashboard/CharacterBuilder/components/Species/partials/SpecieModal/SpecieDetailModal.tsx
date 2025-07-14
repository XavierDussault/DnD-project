import SpecieModalDescription from "./SpecieModalDescription";
import Modal from "../../../Modal";
import SpeciesFeaturesList from "../../SpeciesFeaturesList";
import { Specie, SpecieCore } from "~dtos/constants/species/species";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import { findGlobalSpecie } from "~dtos/utils/speciesUtils";
import {
  mergeSpeciesDescriptions,
  mergeSpeciesFeatures,
} from "../../utils/speciesUtils";

interface Props {
  readonly characterSpecie?: SpecieCore | Specie;
  readonly showChooseSpecieModal: boolean;
  readonly setShowChooseSpecieModal: (val: boolean) => void;
  readonly text: SpecieModalText;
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
  const { parentSpecies } = characterSpecie
    ? findGlobalSpecie(characterSpecie?.name, characterSpecie?.edition)
    : { parentSpecies: undefined };
  console.log({ characterSpecie, parentSpecies });

  const speciesFeature = mergeSpeciesFeatures(
    parentSpecies,
    characterSpecie?.name,
  );

  const speciesDescription = mergeSpeciesDescriptions(
    lang,
    parentSpecies,
    characterSpecie?.name,
  );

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
          speciesFeatureNames={text.features.feats}
          speciesDescriptions={speciesDescription}
          speciesFeatures={speciesFeature}
          characterSpecie={characterSpecie}
        />
        <SpeciesFeaturesList
          speciesFeature={speciesFeature}
          lang={lang}
          featuresText={text.features}
        />
      </div>
    </Modal>
  );
}

export default SpecieDetailModal;
