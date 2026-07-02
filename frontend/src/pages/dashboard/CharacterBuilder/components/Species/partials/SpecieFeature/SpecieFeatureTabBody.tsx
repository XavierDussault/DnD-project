import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import { useTranslation } from "react-i18next";
import { mergeSpeciesFeatures } from "~dtos/utils/speciesUtils";
import SpeciesFeaturesList from "../../SpeciesFeaturesList";
import { useCharacterSpeciesContext } from "../hooks/useCharacterSpeciesContext";

function SpecieFeatureTabBody() {
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "species",
  });

  const SPECIE_MODAL_TEXT = t("specieModal", {
    returnObjects: true,
  }) as SpecieModalText;

  const SPECIE_NAME_TEXT = t("species", {
    returnObjects: true,
  }) as SpeciesNameText;

  const { character, referenceSpecies, parentSpecies } =
    useCharacterSpeciesContext();

  const speciesFeature = referenceSpecies
    ? mergeSpeciesFeatures(parentSpecies, referenceSpecies?.name)
    : [];

  return (
    character && (
      <div>
        <SpeciesFeaturesList
          character={character}
          speciesFeatures={speciesFeature}
          lang={i18n.language}
          modalText={SPECIE_MODAL_TEXT}
          speciesText={SPECIE_NAME_TEXT}
          canChoose
          characterSpecies={referenceSpecies?.name}
        />
      </div>
    )
  );
}

export default SpecieFeatureTabBody;
