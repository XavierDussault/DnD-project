import Loading from "@/components/Loading";
import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import BuilderSpeciesText from "@/locales/interfaces/CharacterBuilder/Species/BuilderSpeciesText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { useTranslation } from "react-i18next";
import { AbilityGenerationMethod } from "~dtos/enums/ability-generation-method";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from "~dtos/utils/speciesUtils";
import { CharacterSpeciesProvider } from "../Species/partials/context/CharacterSpeciesContext";
import SpeciesFeaturesList from "../Species/SpeciesFeaturesList";
import AbilityGenerationSelector from "./AbilityGenerationSelector";
import PointBuySelection from "./PointBuySelection";
import RolledAbilitySelection from "./RolledAbilitySelection";
import ScoreCalculation from "./ScoreCalculation";
import StandardArrayAbilitySelection from "./StandardArrayAbilitySelection";

function Main() {
  const { characterId } = useRouteData();
  const { t, i18n } = useTranslation("characterBuilder");

  const lang = i18n.language;

  const { character, isPending, error, updateChoice } =
    useCharacter(characterId);

  if (error) {
    throw error;
  }

  if (!character || isPending) {
    return <Loading />;
  }

  const ABILITY_PAGE_TEXT = t("abilityScores", {
    returnObjects: true,
  }) as BuilderAbilityScoresText;

  const SPECIES_TEXT = t("species", {
    returnObjects: true,
  }) as BuilderSpeciesText;

  const { parentSpecies, referenceSpecies } = findGlobalSpecies(
    character.species,
  );
  const abilityFeatures = mergeSpeciesFeatures(
    parentSpecies,
    referenceSpecies?.name,
  ).filter(
    (feature) => feature.name === SpeciesFeatureName.ABILITY_SCORE_INCREASE,
  );

  const handleMethodChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    if (updateChoiceRequest.value !== character.abilityGenerationMethod) {
      updateChoice(updateChoiceRequest);
    }
  };

  const handleBaseScoreChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    updateChoice(updateChoiceRequest);
  };

  function displayAbilityScoreSelection() {
    switch (character?.abilityGenerationMethod) {
      case AbilityGenerationMethod.STANDARD_ARRAY:
        return (
          <StandardArrayAbilitySelection
            character={character}
            lang={lang}
            text={ABILITY_PAGE_TEXT}
            onChange={handleBaseScoreChange}
          />
        );
      case AbilityGenerationMethod.ROLLED_MANUAL:
        return (
          <RolledAbilitySelection
            character={character}
            lang={lang}
            text={ABILITY_PAGE_TEXT}
            onChange={handleBaseScoreChange}
          />
        );
      case AbilityGenerationMethod.POINT_BUY:
        return (
          <PointBuySelection
            character={character}
            lang={lang}
            text={ABILITY_PAGE_TEXT}
            onChange={handleBaseScoreChange}
          />
        );
      default:
        return null;
    }
  }

  return (
    <div>
      {character && (
        <div>
          <div className="mb-2.5 text-center text-2xl md:text-left">
            {ABILITY_PAGE_TEXT.title}
          </div>

          <AbilityGenerationSelector
            character={character}
            text={ABILITY_PAGE_TEXT.form}
            lang={lang}
            onChange={handleMethodChange}
          />

          <div className="mb-5 flex flex-col gap-2 border-b border-[#eaeaea] pb-5">
            {displayAbilityScoreSelection()}
          </div>

          <CharacterSpeciesProvider character={character}>
            <SpeciesFeaturesList
              characterSpecies={character.species?.name}
              lang={lang}
              canChoose
              modalText={SPECIES_TEXT.specieModal}
              speciesText={SPECIES_TEXT.species}
              character={character}
              speciesFeatures={abilityFeatures}
              displaySpeciesName
            />
          </CharacterSpeciesProvider>

          <ScoreCalculation character={character} text={ABILITY_PAGE_TEXT} />
        </div>
      )}
    </div>
  );
}

export default Main;
