import {
  CharacterClass,
  CLASSES,
} from "~dtos/constants/classes/character-class";
import { Source } from "~dtos/enums/source";
import ClassList from "./ClassList";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import ClassDetailModal from "./partials/ClassDetailModal";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";

function ClassSelectionPage() {
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });
  const MODAL_TEXT: ClassModalText = t("modal", { returnObjects: true });
  const CLASSNAMES: CharacterClassText = t("classNames", {
    returnObjects: true,
  });
  const [selectedClass, setSelectedClass] = useState<CharacterClass>();
  const [showChooseClassModal, setShowChooseClassModal] = useState(false);
  const actualClasses = CLASSES.filter(
    (characterClass) => characterClass.edition === 2024
  );
  const legacyClasses = CLASSES.filter(
    (characterClass) => characterClass.edition === 2014
  );
  const otherSourcesClasses = CLASSES.filter(
    (characterClass) => characterClass.source !== Source.PLAYER_HANDBOOK
  );

  useEffect(() => {
    setShowChooseClassModal(selectedClass !== undefined);
  }, [selectedClass]);

  return (
    <>
      <h2 className="text-2xl font-normal m-0">{t("title")}</h2>
      {actualClasses.length > 0 && (
        <ClassList
          classList={actualClasses}
          title="Core Rules"
          setSelectedClass={setSelectedClass}
        ></ClassList>
      )}
      {legacyClasses.length > 0 && (
        <ClassList
          classList={legacyClasses}
          title="Legacy (includes 2014 rules)"
          setSelectedClass={setSelectedClass}
        ></ClassList>
      )}
      {otherSourcesClasses.length > 0 && (
        <ClassList
          classList={otherSourcesClasses}
          title="Critical Role"
          setSelectedClass={setSelectedClass}
        ></ClassList>
      )}
      <ClassDetailModal
        characterClass={selectedClass}
        setShowChooseClassModal={setShowChooseClassModal}
        text={MODAL_TEXT}
        classNames={CLASSNAMES}
        showChooseClassModal={showChooseClassModal}
        setSelectedClass={setSelectedClass}
        lang={i18n.language}
      ></ClassDetailModal>
    </>
  );
}
export default ClassSelectionPage;
