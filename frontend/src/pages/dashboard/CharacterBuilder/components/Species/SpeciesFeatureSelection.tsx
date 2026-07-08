import Loading from "@/components/Loading";
import BuilderSpeciesText from "@/locales/interfaces/CharacterBuilder/Species/BuilderSpeciesText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { SpeciesName } from "~dtos/enums/species/species-name";
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from "~dtos/utils/speciesUtils";
import Paragraph from "../Paragraph";
import { CharacterSpeciesProvider } from "./partials/context/CharacterSpeciesContext";
import { useRequireSpecies } from "./partials/hooks/useRequireSpecies";
import SpeciesFeatureSelectionTabGroup from "./SpeciesFeatureSelectionTabGroup";
import { mergeSpeciesDescriptions } from "./utils/speciesUtils";

function SpeciesFeatureSelection() {
  const { characterId } = useRouteData();
  const { character, isPending } = useCharacter(characterId);

  useRequireSpecies(characterId, character);

  const navigate = useNavigate();
  const { t, i18n } = useTranslation("characterBuilder");

  const TEXT = t("species", {
    returnObjects: true,
  }) as BuilderSpeciesText;

  const characterSpecie = character?.species;

  const { referenceSpecies, parentSpecies } = characterSpecie
    ? findGlobalSpecies(characterSpecie)
    : { referenceSpecies: null, parentSpecies: null };

  const speciesFeatures = mergeSpeciesFeatures(
    parentSpecies,
    characterSpecie?.name,
  );

  const speciesDescriptions = mergeSpeciesDescriptions(
    i18n.language,
    parentSpecies,
    characterSpecie?.name,
  );

  const handleNavigate = () =>
    navigate(`/characters/builder/${characterId}/species-manage-choose`);

  if (!character || isPending) {
    return <Loading />;
  }

  return (
    <>
      <div className="mb-5 border-b border-b-black pb-5 md:flex md:items-center">
        <div className="md:pr-7.5 md:flex-1">
          <div className="mb-5 flex items-center border-b border-b-[#f1f1f1] pb-5 md:mb-0 md:flex-col md:items-start md:border-b-0 md:pb-0">
            <div>
              <div className="float-right mb-2.5 ml-2.5 box-border">
                <div className="flex justify-center">
                  <img
                    className="size-25 rounded-[3px]"
                    src={referenceSpecies?.image}
                    alt=""
                  />
                </div>
                <div
                  className="mt-2.5 cursor-pointer text-center text-[#1c9aef]"
                  onClick={handleNavigate}
                  onKeyDown={(e) => handleKeyboardEvent(e, handleNavigate)}
                  tabIndex={0}
                  role="button"
                >
                  {TEXT.changeSpecies}
                </div>
              </div>
              <div className="mb-4 mt-0 text-left text-2xl leading-[1.2] ">
                {TEXT.species[characterSpecie?.name ?? SpeciesName.HUMAN]}
              </div>
              <div className="text-base leading-normal">
                {speciesDescriptions.map(
                  (description) =>
                    description?.paragraphs.map((paragraph) => (
                      <Paragraph
                        key={`species-desc-${speciesDescriptions.indexOf(
                          description,
                        )}-${description.paragraphs.indexOf(paragraph)}`}
                        paragraph={paragraph}
                      />
                    )),
                )}
              </div>
              <div className="mt-4 text-sm leading-normal">
                <p className="text-sm font-bold">
                  {`${TEXT.specieModal.traits(
                    TEXT.species[characterSpecie?.name ?? SpeciesName.HUMAN],
                  )}: `}
                  <span className="font-normal">
                    {speciesFeatures
                      .map((feat) => TEXT.features[feat.name])
                      .join(", ")}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative my-5 border-b border-b-[#f1f1f1] pb-1">
        <CharacterSpeciesProvider character={character}>
          <SpeciesFeatureSelectionTabGroup tabsText={TEXT.tabs} />
        </CharacterSpeciesProvider>
      </div>
    </>
  );
}

export default SpeciesFeatureSelection;
