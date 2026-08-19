import Loading from "@/components/Loading";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useCharacterClass from "@/pages/dashboard/Characters/hooks/useCharacterClass";
import { toastSuccess } from "@/utils/notification";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { CLASSES } from "~dtos/constants/classes/character-class";
import { ClassName } from "~dtos/enums/class-name";
import { Source } from "~dtos/enums/source";
import { CharacterClass } from "~dtos/types/character-class.type";
import ClassList from "./ClassList";
import ClassDetailModal from "./partials/ClassModal/ClassDetailModal";
import { CharacterClassProvider } from "./partials/context/CharacterClassContext";

interface Props {
  readonly characterId?: string;
}

function ClassSelection({ characterId = "" }: Props) {
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });
  const MODAL_TEXT = t("classModal", { returnObjects: true }) as ClassModalText;

  const { character } = useCharacter(characterId);
  const { addClass, isPending } = useCharacterClass(characterId);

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
      addClass(
        {
          className: selectedClass?.type,
          edition: selectedClass.edition,
        },
        { onSuccess: () => toastSuccess(t("classAdded")) },
      );
    }
  }

  if (isPending || !character) {
    return <Loading />;
  }

  return (
    <>
      <h2 className="m-0 text-2xl font-normal">{t("title")}</h2>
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
        character={character}
        classLevel={{ name: ClassName.BARBARIAN, level: 0, edition: 2014 }}
      >
        <ClassDetailModal
          characterClass={selectedClass}
          setShowChooseClassModal={setShowChooseClassModal}
          text={MODAL_TEXT}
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
