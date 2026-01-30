import { Source } from "~dtos/enums/source";
import SpeciesList from "./SpeciesList";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import Loading from "@/components/Loading";
import { Specie, SpecieCore, SPECIES } from "~dtos/constants/species/species";
import { CharacterSpeciesProvider } from "./partials/context/CharacterSpeciesContext";
import SpecieDetailModal from "./partials/SpecieModal/SpecieDetailModal";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { useNavigate } from "react-router-dom";
import { findReferenceSpecie } from "~dtos/utils/speciesUtils";

function SpeciesSelection() {
  const { characterId } = useRouteData();

  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "species",
  });
  const MODAL_TEXT = t("specieModal", {
    returnObjects: true,
  }) as SpecieModalText;

  const SPECIES_NAMES = t("species", {
    returnObjects: true,
  }) as SpeciesNameText;

  const { character, changeSpecies, isPending } = useCharacter(characterId);
  const navigate = useNavigate();
  const [selectedSpecie, setSelectedSpecie] = useState<SpecieCore | Specie>();
  const [showChooseSpecieModal, setShowChooseSpecieModal] = useState(false);

  const sortedSpecies = SPECIES.sort((a, b) =>
    SPECIES_NAMES[a.name].localeCompare(SPECIES_NAMES[b.name]),
  );

  const actualSpecies = sortedSpecies.filter(
    (specie) => specie.edition === 2024,
  );
  const legacySpecies = sortedSpecies.filter(
    (specie) => specie.edition === 2014,
  );
  const otherSourcesSpecies = sortedSpecies.filter(
    (specie) => specie.source !== Source.PLAYER_HANDBOOK,
  );

  const handleNavigate = () =>
    navigate(`/characters/builder/${characterId}/species-manage`);

  useEffect(() => {
    setShowChooseSpecieModal(selectedSpecie !== undefined);
  }, [selectedSpecie]);

  function onChooseSpecie() {
    if (selectedSpecie) {
      changeSpecies(
        {
          speciesName: selectedSpecie?.name,
          edition: selectedSpecie.edition,
        },
        { onSuccess: handleNavigate },
      );
    }
  }

  const referenceSpecies = character?.species
    ? findReferenceSpecie(character.species)
    : undefined;

  if (isPending) {
    return <Loading />;
  }

  return (
    <CharacterSpeciesProvider character={character}>
      <h2 className="text-2xl font-normal m-0">
        {t(character?.species ? "changeTitle" : "chooseTitle")}
      </h2>

      {referenceSpecies && (
        <>
          <div className="mt-6">
            <h3 className="font-roboto-condensed text-base font-bold my-1.5">
              Current Species
            </h3>
            <div className="items-center flex gap-4">
              <img
                className="rounded-[3px]"
                src={referenceSpecies.image}
                alt={SPECIES_NAMES[referenceSpecies.name]}
                width="50"
                height="50"
              />
              <p className="text-lg m-0 uppercase">
                {SPECIES_NAMES[referenceSpecies.name]}
              </p>
              <button
                className=" bg-[#1c9aef] border-none ml-auto font-roboto-condensed text-[.5rem] gap-1.5 leading-none py-1.25 px-2.5 text-white items-center rounded-sm cursor-pointer inline-flex font-medium uppercase transition-all duration-200 hover:border-none hover:bg-[color-mix(in_srgb,#1c9aef,#232b2f_20%)]"
                onClick={handleNavigate}
              >
                Keep Species
              </button>
            </div>
          </div>
          <hr className="my-5 border-black" />
        </>
      )}

      {actualSpecies.length > 0 && (
        <SpeciesList
          speciesList={actualSpecies}
          title={t("coreRules")}
          setSelectedSpecie={setSelectedSpecie}
        ></SpeciesList>
      )}
      {legacySpecies.length > 0 && (
        <SpeciesList
          speciesList={legacySpecies}
          title={t("legacy")}
          setSelectedSpecie={setSelectedSpecie}
        ></SpeciesList>
      )}
      {otherSourcesSpecies.length > 0 && (
        <SpeciesList
          speciesList={otherSourcesSpecies}
          title={t("Other Sources")}
          setSelectedSpecie={setSelectedSpecie}
        ></SpeciesList>
      )}
      <SpecieDetailModal
        character={character}
        characterSpecie={selectedSpecie}
        setShowChooseSpecieModal={setShowChooseSpecieModal}
        text={MODAL_TEXT}
        species={SPECIES_NAMES}
        showChooseSpecieModal={showChooseSpecieModal}
        setSelectedSpecie={setSelectedSpecie}
        onChooseSpecie={() => onChooseSpecie()}
        lang={i18n.language}
      ></SpecieDetailModal>
    </CharacterSpeciesProvider>
  );
}
export default SpeciesSelection;
