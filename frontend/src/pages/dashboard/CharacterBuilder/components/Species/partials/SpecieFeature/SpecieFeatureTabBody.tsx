import { useTranslation } from "react-i18next";
import { useCharacterSpecieContext } from "../hooks/useCharacterSpecieContext";
import { mergeSpeciesFeatures } from "../../utils/speciesUtils";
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

  const { character, referenceSpecie, parentSpecie } =
    useCharacterSpecieContext();

  const speciesFeature = referenceSpecie
    ? mergeSpeciesFeatures(parentSpecie, referenceSpecie?.name)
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
        />
      </div>
    )
  );
}

export default SpecieFeatureTabBody;
