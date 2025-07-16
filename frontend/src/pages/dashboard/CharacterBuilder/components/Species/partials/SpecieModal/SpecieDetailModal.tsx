import SpecieModalDescription from "./SpecieModalDescription";
import Modal from "../../../Modal";
import SpeciesFeaturesList from "../../SpeciesFeaturesList";
import { Specie, SpecieCore } from "~dtos/constants/species/species";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import { mergeSpeciesDescriptions } from "../../utils/speciesUtils";
import { mergeSpeciesFeatures } from "~dtos/utils/speciesUtils";
import { Character } from "~dtos/dto/character-dto";
import { useCharacterSpecieContext } from "../hooks/useCharacterSpecieContext";

interface Props {
  readonly character?: Character;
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
  character = undefined,
  characterSpecie = undefined,
  showChooseSpecieModal,
  setShowChooseSpecieModal,
  text,
  species,
  setSelectedSpecie,
  onChooseSpecie,
  lang,
}: Props) {
  const { referenceSpecies, parentSpecies } = useCharacterSpecieContext();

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
          traitsFn={text.traits}
          species={species}
          speciesFeatureNames={text.features.feats}
          speciesDescriptions={speciesDescription}
          speciesFeatures={speciesFeature}
          characterSpecie={characterSpecie}
        />
        <SpeciesFeaturesList
          character={character}
          speciesFeatures={speciesFeature}
          lang={lang}
          featuresText={text.features}
          characterSpecies={referenceSpecies?.name}
        />
      </div>
    </Modal>
  );
}

export default SpecieDetailModal;
