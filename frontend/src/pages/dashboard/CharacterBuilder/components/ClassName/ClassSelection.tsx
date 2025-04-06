import {
  CharacterClass,
  CLASSES,
} from "~dtos/constants/classes/character-class";
import { Source } from "~dtos/enums/source";
import ClassList from "./ClassList";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import ClassDetailModal from "./partials/ClassModal/ClassDetailModal";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import Loading from "@/components/Loading";
import { CharacterClassProvider } from "./partials/context/CharacterClassContext";
import { ClassName } from "~dtos/enums/class-name";

interface Props {
  readonly characterId?: string;
}

function ClassSelection({ characterId = "" }: Props) {
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });
  const MODAL_TEXT: ClassModalText = t("classModal", { returnObjects: true });
  const CLASSNAMES: CharacterClassText = t("classNames", {
    returnObjects: true,
  });

  const { addClass, isPending } = useCharacter(characterId);

  const [selectedClass, setSelectedClass] = useState<CharacterClass>();
  const [showChooseClassModal, setShowChooseClassModal] = useState(false);
  const actualClasses = CLASSES.filter(
    (characterClass) => characterClass.edition === 2024,
  );
  const legacyClasses = CLASSES.filter(
    (characterClass) => characterClass.edition === 2014,
  );
  const otherSourcesClasses = CLASSES.filter(
    (characterClass) => characterClass.source !== Source.PLAYER_HANDBOOK,
  );

  useEffect(() => {
    setShowChooseClassModal(selectedClass !== undefined);
  }, [selectedClass]);

  function onChooseClass() {
    if (selectedClass) {
      addClass({
        className: selectedClass?.type,
        edition: selectedClass.edition,
      });
    }
  }

  if (isPending) {
    return <Loading />;
  }

  return (
    <>
      <h2 className="text-2xl font-normal m-0">{t("title")}</h2>
      {actualClasses.length > 0 && (
        <ClassList
          classList={actualClasses}
          title={t("coreRules")}
          setSelectedClass={setSelectedClass}
        ></ClassList>
      )}
      {legacyClasses.length > 0 && (
        <ClassList
          classList={legacyClasses}
          title={t("legacy")}
          setSelectedClass={setSelectedClass}
        ></ClassList>
      )}
      {otherSourcesClasses.length > 0 && (
        <ClassList
          classList={otherSourcesClasses}
          title={t("Other Sources")}
          setSelectedClass={setSelectedClass}
        ></ClassList>
      )}
      <CharacterClassProvider
        classLevel={{ name: ClassName.BARBARIAN, level: 0, edition: 2014 }}
      >
        <ClassDetailModal
          characterClass={selectedClass}
          setShowChooseClassModal={setShowChooseClassModal}
          text={MODAL_TEXT}
          classNames={CLASSNAMES}
          showChooseClassModal={showChooseClassModal}
          setSelectedClass={setSelectedClass}
          onChooseClass={() => onChooseClass()}
          lang={i18n.language}
        ></ClassDetailModal>
      </CharacterClassProvider>
    </>
  );
}
export default ClassSelection;
