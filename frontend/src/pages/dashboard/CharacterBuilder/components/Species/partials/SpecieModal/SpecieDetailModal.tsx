import SpecieModalDescription from "./SpecieModalDescription";
import Modal from "../../../Modal";
import SpeciesFeaturesList from "../../SpeciesFeaturesList";
import { Specie, SpecieCore } from "~dtos/constants/species/species";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import {
  mergeSpeciesDescriptions,
  mergeSpeciesFeatures,
} from "../../utils/speciesUtils";
import { SpeciesName } from "~dtos/enums/species/species-name";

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
    ? findGlobalSpecies(characterSpecie?.name, characterSpecie?.edition)
    : { parentSpecies: undefined };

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
          speciesFeatures={speciesFeature}
          lang={lang}
          featuresText={text.features}
        />
      </div>
    </Modal>
  );
}

export default SpecieDetailModal;
function findGlobalSpecies(
  name: SpeciesName,
  edition: number,
): { parentSpecies: any } {
  throw new Error("Function not implemented.");
}
