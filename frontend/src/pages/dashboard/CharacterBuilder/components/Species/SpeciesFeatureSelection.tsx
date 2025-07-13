import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import { ClassName } from "~dtos/enums/class-name";
import ConfirmDeleteModal from "@/components/Modal/ConfirmDeleteModal";
import ConfirmDeleteModalText from "@/locales/interfaces/Modals/ConfirmDeleteModalText";
import Loading from "@/components/Loading";
import { CharacterSpecieProvider } from "./partials/context/CharacterSpecieContext";
import SpeciesFeatureSelectionTabGroup from "./SpeciesFeatureSelectionTabGroup";

interface Props {
  readonly characterId?: string;
}

function SpeciesFeatureSelection({ characterId = "" }: Props) {
  const { character, removeClass, isPending } = useCharacter(characterId);
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const DELETE_MODAL_TEXT: ConfirmDeleteModalText = t("removeClassModal", {
    returnObjects: true,
  });

  const tabsText: BuilderClassNameText["tabs"] = t("tabs", {
    returnObjects: true,
  });

  const [showRemoveClassModal, setShowRemoveClassModal] = useState(false);
  const [selectedClassName, setSelectedClassName] = useState<ClassName>();

  if (isPending) {
    return <Loading />;
  }

  return (
    <>
      <div className="mb-5 border-b border-b-black pb-5 md:flex md:items-center">
        <div className="md:flex-1 md:pr-[30px]">
          <div className="mb-5 flex  items-center border-b border-b-[#f1f1f1] pb-5 md:mb-0 md:flex-col md:items-start md:border-b-0 md:pb-0">
            <div className="flex-1 text-[15px] leading-6">
              <div className="font-roboto-condensed text-xl font-bold">
                {t("characterLevel")}: {character?.level}
              </div>
            </div>
          </div>
        </div>
        <div className="md:max-w-[60%]">
          <div className="flex md:m-0 md:items-center md:rounded-[3px] md:border md:border-[#e1e1e1] md:bg-white md:p-2.5 "></div>
        </div>
      </div>

      <div className="border-b border-b-[#f1f1f1] my-5 pb-1 relative">
        <CharacterSpecieProvider character={character}>
          <SpeciesFeatureSelectionTabGroup tabsText={tabsText} />
        </CharacterSpecieProvider>
      </div>

      <ConfirmDeleteModal
        text={DELETE_MODAL_TEXT}
        showDeleteModal={showRemoveClassModal}
        setConfirmDelete={() => {
          if (selectedClassName) {
            removeClass({ className: selectedClassName });
            setSelectedClassName(undefined);
            setShowRemoveClassModal(false);
          }
        }}
        setShowDeleteModal={setShowRemoveClassModal}
      />
    </>
  );
}

export default SpeciesFeatureSelection;
