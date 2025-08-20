import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { useTranslation } from "react-i18next";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from "~dtos/utils/speciesUtils";
import SpeciesFeaturesList from "../Species/SpeciesFeaturesList";
import BuilderSpeciesText from "@/locales/interfaces/CharacterBuilder/Species/BuilderSpeciesText";
import { CharacterSpecieProvider } from "../Species/partials/context/CharacterSpecieContext";
import { AbilityGenerationMethod } from "~dtos/enums/ability-generation-method";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import StandardArrayAbilitySelection from "./StandardArrayAbilitySelection";
import { Character } from "~dtos/dto/character-dto";
import RolledAbilitySelection from "./RolledAbilitySelection";
import AbilityGenerationSelector from "./AbilityGenerationSelector";
import ScoreCalculation from "./ScoreCalculation";
import PointBuySelection from "./PointBuySelection";

function Main() {
  const { characterId } = useRouteData();
  const { t, i18n } = useTranslation("characterBuilder");

  const lang = i18n.language;

  const { character, error, updateChoice } = useCharacter(characterId);

  // SELECT
  //    MANUAL/ROLLED
  //        Dropdowns 6x
  //        Rolled groups (max 3)
  //    POINT_BUY
  //        subtitle
  //        Dropdowns 6x

  // SCORE CALCULATION
  // Paragraph
  // Tables

  if (error) {
    throw error;
  }

  const ABILITY_PAGE_TEXT: BuilderAbilityScoresText = t("abilityScores", {
    returnObjects: true,
  });

  const SPECIES_TEXT: BuilderSpeciesText = t("species", {
    returnObjects: true,
  });

  const { parentSpecies, referenceSpecies } = findGlobalSpecies(
    character?.species,
  );
  const abilityFeatures = mergeSpeciesFeatures(
    parentSpecies,
    referenceSpecies?.name,
  ).filter(
    (feature) => feature.name === SpeciesFeatureName.ABILITY_SCORE_INCREASE,
  );

  const handleMethodChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    if (updateChoiceRequest.value !== character?.abilityGenerationMethod) {
      updateChoice(updateChoiceRequest);
    }
  };

  const handleBaseScoreChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    updateChoice(updateChoiceRequest);
  };

  function displayAbilityScoreSelection(character: Character) {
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
            {displayAbilityScoreSelection(character)}
          </div>

          <CharacterSpecieProvider character={character}>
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
          </CharacterSpecieProvider>

          <ScoreCalculation character={character} text={ABILITY_PAGE_TEXT} />
        </div>
      )}
    </div>
  );
}

export default Main;
