import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { useTranslation } from "react-i18next";
import Loading from "@/components/Loading";
import { CharacterSpeciesProvider } from "./partials/context/CharacterSpeciesContext";
import SpeciesFeatureSelectionTabGroup from "./SpeciesFeatureSelectionTabGroup";
import BuilderSpeciesText from "@/locales/interfaces/CharacterBuilder/Species/BuilderSpeciesText";
import { mergeSpeciesDescriptions } from "./utils/speciesUtils";
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from "~dtos/utils/speciesUtils";
import Paragraph from "../Paragraph";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { useNavigate } from "react-router-dom";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { useRequireSpecies } from "./partials/hooks/useRequireSpecies";
import { handleKeyboardEvent } from "@/utils/eventHelper";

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

  if (isPending) {
    return <Loading />;
  }

  return (
    <>
      <div className="mb-5 border-b border-b-black pb-5 md:flex md:items-center">
        <div className="md:flex-1 md:pr-[30px]">
          <div className="mb-5 flex items-center border-b border-b-[#f1f1f1] pb-5 md:mb-0 md:flex-col md:items-start md:border-b-0 md:pb-0">
            <div>
              <div className="float-right mb-2.5 ml-2.5 box-border">
                <div className="flex justify-center">
                  <img
                    className="rounded-[3px] size-[100px]"
                    src={referenceSpecies?.image}
                    alt=""
                  />
                </div>
                <div
                  className="text-[#1c9aef] cursor-pointer mt-2.5 text-center"
                  onClick={handleNavigate}
                  onKeyDown={(e) => handleKeyboardEvent(e, handleNavigate)}
                  tabIndex={0}
                  role="button"
                >
                  {TEXT.changeSpecies}
                </div>
              </div>
              <div className="mt-0  text-left text-2xl leading-[1.2] mb-4 ">
                {TEXT.species[characterSpecie?.name ?? SpeciesName.HUMAN]}
              </div>
              <div className="text-base leading-[1.5]">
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
              <div className="mt-4 text-sm leading-[1.5]">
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

      <div className="border-b border-b-[#f1f1f1] my-5 pb-1 relative">
        <CharacterSpeciesProvider character={character}>
          <SpeciesFeatureSelectionTabGroup tabsText={TEXT.tabs} />
        </CharacterSpeciesProvider>
      </div>
    </>
  );
}

export default SpeciesFeatureSelection;
