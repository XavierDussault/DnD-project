import Loading from "@/components/Loading";
import ConfirmDeleteModal from "@/components/Modal/ConfirmDeleteModal";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import ManageXpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageXpModalText";
import ConfirmDeleteModalText from "@/locales/interfaces/Modals/ConfirmDeleteModalText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useCharacterClass from "@/pages/dashboard/Characters/hooks/useCharacterClass";
import { toastSuccess } from "@/utils/notification";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HealthPoints } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import CharacterFeatureManager from "./partials/CharacterFeatureManager";
import CharacterGlobalInformations from "./partials/CharacterGlobalInformations";
import ManageHpModal from "./partials/HpModal/ManageHpModal";
import ManageXpModal from "./partials/XPModal/ManageXpModal";

interface Props {
  readonly characterId?: string;
}

function ClassFeatureSelection({ characterId = "" }: Props) {
  const { character, updateXp, updateHp, isPending } =
    useCharacter(characterId);

  const { removeClass } = useCharacterClass(characterId);
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const XP_MODAL_TEXT = t("xpModal", {
    returnObjects: true,
  }) as ManageXpModalText;

  const HP_MODAL_TEXT = t("hpModal", {
    returnObjects: true,
  }) as ManageHpModalText;

  const DELETE_MODAL_TEXT = t("removeClassModal", {
    returnObjects: true,
  }) as ConfirmDeleteModalText;

  const CLASSNAMES = t("classNames", {
    returnObjects: true,
  }) as CharacterClassText;

  const [showManageXpModal, setShowManageXpModal] = useState(false);
  const [showManageHpModal, setShowManageHpModal] = useState(false);
  const [showRemoveClassModal, setShowRemoveClassModal] = useState(false);
  const [selectedClassName, setSelectedClassName] = useState<ClassName>();

  function onApplyXpChange(xp: number) {
    updateXp(
      { xp },
      {
        onSuccess: () => {
          toastSuccess(XP_MODAL_TEXT.xpUpdated);
        },
      },
    );
  }

  function onApplyHpChange(healthPoints: HealthPoints) {
    updateHp(healthPoints, {
      onSuccess: () => {
        toastSuccess(HP_MODAL_TEXT.hpUpdated);
      },
    });
  }

  if (isPending || !character) {
    return <Loading />;
  }

  return (
    <>
      <CharacterGlobalInformations
        character={character}
        setShowManageXpModal={setShowManageXpModal}
        setShowManageHpModal={setShowManageHpModal}
      />
      <CharacterFeatureManager
        character={character}
        handleRemoveClass={(className) => {
          setSelectedClassName(className);
          setShowRemoveClassModal(true);
        }}
      />
      <ManageXpModal
        currentXp={character.xp}
        showManageXpModal={showManageXpModal}
        setShowManageXpModal={setShowManageXpModal}
        text={XP_MODAL_TEXT}
        onApplyXpChange={(xp: number) => onApplyXpChange(xp)}
      ></ManageXpModal>
      <ManageHpModal
        character={character}
        showManageHpModal={showManageHpModal}
        setShowManageHpModal={setShowManageHpModal}
        text={HP_MODAL_TEXT}
        onApplyHpChange={(healthPoints: HealthPoints) =>
          onApplyHpChange(healthPoints)
        }
        classNames={CLASSNAMES}
      />
      <ConfirmDeleteModal
        text={DELETE_MODAL_TEXT}
        showDeleteModal={showRemoveClassModal}
        setConfirmDelete={() => {
          if (selectedClassName) {
            removeClass(
              { className: selectedClassName },
              { onSuccess: () => toastSuccess(t("classRemoved")) },
            );
            setSelectedClassName(undefined);
            setShowRemoveClassModal(false);
          }
        }}
        setShowDeleteModal={setShowRemoveClassModal}
      />
    </>
  );
}

export default ClassFeatureSelection;
