import { Source } from "~dtos/enums/source";
import SpeciesList from "./SpeciesList";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import Loading from "@/components/Loading";
import { Specie, SpecieCore, SPECIES } from "~dtos/constants/species/species";
import { CharacterSpecieProvider } from "./partials/context/CharacterSpecieContext";
import SpecieDetailModal from "./partials/SpecieModal/SpecieDetailModal";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { useNavigate } from "react-router-dom";

function SpeciesSelection() {
  const { characterId } = useRouteData();

  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "species",
  });
  const MODAL_TEXT: SpecieModalText = t("specieModal", {
    returnObjects: true,
  });
  const SPECIES_NAMES: SpeciesNameText = t("species", {
    returnObjects: true,
  });

  const { character, changeSpecies, isPending } = useCharacter(characterId);
  const navigate = useNavigate();
  const [selectedSpecie, setSelectedSpecie] = useState<SpecieCore | Specie>();
  const [showChooseSpecieModal, setShowChooseSpecieModal] = useState(false);

  const actualSpecies = SPECIES.filter((specie) => specie.edition === 2024);
  const legacySpecies = SPECIES.filter((specie) => specie.edition === 2014);
  const otherSourcesSpecies = SPECIES.filter(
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

  if (isPending) {
    return <Loading />;
  }

  return (
    <>
      <h2 className="text-2xl font-normal m-0">
        {t(character?.species ? "changeTitle" : "chooseTitle")}
      </h2>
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
      <CharacterSpecieProvider>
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
      </CharacterSpecieProvider>
    </>
  );
}
export default SpeciesSelection;
