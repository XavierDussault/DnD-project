import { useTranslation } from "react-i18next";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { useCharacterSpecieContext } from "../hooks/useCharacterSpecieContext";
import { mapSpeciesFeatures } from "../../utils/speciesUtils";
import SpeciesFeaturesList from "../../SpeciesFeaturesList";

function SpecieFeatureTabBody() {
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const SPECIE_MODAL_FEATURES_TEXT: ClassModalText["features"] = t(
    "classModal.features",
    {
      returnObjects: true,
    },
  );

  const { character, referenceSpecie, parentSpecie } =
    useCharacterSpecieContext();

  const speciesFeature = referenceSpecie
    ? mapSpeciesFeatures(parentSpecie, referenceSpecie?.name)
    : [];

  return (
    character && (
      <div>
        <SpeciesFeaturesList
          speciesFeature={speciesFeature}
          lang={i18n.language}
          featuresText={SPECIE_MODAL_FEATURES_TEXT}
        />
      </div>
    )
  );
}

export default SpecieFeatureTabBody;
