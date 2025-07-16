import { useTranslation } from "react-i18next";
import { useCharacterSpecieContext } from "../hooks/useCharacterSpecieContext";
import { mergeSpeciesFeatures } from "~dtos/utils/speciesUtils";
import SpeciesFeaturesList from "../../SpeciesFeaturesList";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";

function SpecieFeatureTabBody() {
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "species",
  });

  const SPECIE_MODAL_FEATURES_TEXT: SpecieModalText["features"] = t(
    "specieModal.features",
    {
      returnObjects: true,
    },
  );

  const { character, referenceSpecies, parentSpecies } =
    useCharacterSpecieContext();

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
          featuresText={SPECIE_MODAL_FEATURES_TEXT}
          canChoose
          characterSpecies={referenceSpecies?.name}
        />
      </div>
    )
  );
}

export default SpecieFeatureTabBody;
