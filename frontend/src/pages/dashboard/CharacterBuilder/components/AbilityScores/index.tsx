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
import { Ability } from "~dtos/enums/ability";
import AbilityScoreSummary from "./AbilityScoreSummary";
import { CharacterSpecieProvider } from "../Species/partials/context/CharacterSpecieContext";
import Bull from "@/assets/icons/Bull.svg";
import Lynx from "@/assets/icons/Lynx.svg";
import Bear from "@/assets/icons/Bear.svg";
import Fox from "@/assets/icons/Fox.svg";
import Owl from "@/assets/icons/Owl.svg";
import Eagle from "@/assets/icons/Eagle.svg";
import OptionSelect from "../OptionSelect";
import { translateOptionText } from "../../builder.utils";
import { AbilityGenerationMethod } from "~dtos/enums/ability-generation-method";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { getTotalAbilityScore } from "~dtos/constants/utils/classes-utils";

function Main() {
  const abilityIcons: Record<Ability, string> = {
    [Ability.STRENGTH]: Bull,
    [Ability.DEXTERITY]: Lynx,
    [Ability.CONSTITUTION]: Bear,
    [Ability.INTELLIGENCE]: Fox,
    [Ability.WISDOM]: Owl,
    [Ability.CHARISMA]: Eagle,
  };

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

  function displayAbilityScoreSelection() {
    switch (character?.abilityGenerationMethod) {
      case AbilityGenerationMethod.STANDARD_ARRAY:
        return displayStandardArraySelection();
    }
  }

  function displayStandardArraySelection() {
    return (
      <div className="flex flex-wrap justify-between">
        {Object.values(Ability).map((ability) => {
          const totalScore = getTotalAbilityScore(
            ability,
            character?.abilityScores,
          );
          return (
            <div className="mt-2.5 py-0 px-[5px] w-1/3 md:w-1/6">
              <div className="m-0">
                <span className="text-center uppercase">
                  <OptionSelect
                    id={`baseScore.${ability}`}
                    lang={lang}
                    text={ABILITY_PAGE_TEXT.form}
                    label={ability}
                    character={character}
                    onSelectionChange={(value) => handleBaseScoreChange(value)}
                    optionGroup={{
                      isInfinite: false,
                      section: "abilityScores",
                      type: "baseScore",
                      options: [8, 10, 12, 13, 14, 15].map((value) => ({
                        text: value.toString(),
                        value: value.toString(),
                      })),
                      upgrades: { times: 1 },
                    }}
                  />
                </span>

                <div className="my-2.5 leading-normal font-bold text-center">
                  Total: {totalScore > 0 ? totalScore : "--"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      {character && (
        <div>
          <div className="mb-2.5 text-center text-2xl md:text-left">
            {ABILITY_PAGE_TEXT.title}
          </div>

          <div className="mb-4">
            <OptionSelect
              id={"abilityGenerationMethod"}
              character={character}
              onSelectionChange={(value) => {
                handleMethodChange(value);
              }}
              lang={lang}
              text={ABILITY_PAGE_TEXT.form}
              optionGroup={{
                isInfinite: false,
                section: "abilityScores",
                type: "generationMethod",
                options: Object.values(AbilityGenerationMethod).map(
                  (method) => ({
                    text: translateOptionText(
                      "generationMethod",
                      method,
                      "abilityScores",
                    ),
                    value: method,
                  }),
                ),
                upgrades: { times: 1 },
              }}
            />
          </div>

          <div className="mb-5 flex flex-col gap-2 border-b border-[#eaeaea] pb-5">
            {displayAbilityScoreSelection()}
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

          <>
            <div className="my-2.5 text-center text-2xl md:text-left">
              {ABILITY_PAGE_TEXT.subtitle}
            </div>
            <p className="m-0 mb-[15px]">
              {ABILITY_PAGE_TEXT.calculationParagraph}
            </p>
            <div className="md:gap-3 md:grid md:grid-cols-[1fr_1fr_1fr]">
              {Object.values(Ability).map((ability) => (
                <AbilityScoreSummary
                  key={ability}
                  ability={ability}
                  character={character}
                  icon={abilityIcons[ability]}
                />
              ))}
            </div>
          </>
        </div>
      )}
    </div>
  );
}

export default Main;
