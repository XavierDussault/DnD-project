import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import ManageXpModal from "./partials/XPModal/ManageXpModal";
import { useTranslation } from "react-i18next";
import ManageXpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageXpModalText";
import { useState } from "react";
import { getMaxHitPoints } from "@/pages/dashboard/Characters/utils/utils";
import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import ManageHpModal from "./partials/HpModal/ManageHpModal";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { HealthPoints } from "~dtos/dto/character-dto";

interface Props {
  readonly characterId?: string;
}

function FeatureSelection({ characterId = "" }: Props) {
  const { character, updateXp, updateHp } = useCharacter(characterId);
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });
  const XP_MODAL_TEXT: ManageXpModalText = t("xpModal", {
    returnObjects: true,
  });
  const HP_MODAL_TEXT: ManageHpModalText = t("hpModal", {
    returnObjects: true,
  });

  const CLASSNAMES: CharacterClassText = t("classNames", {
    returnObjects: true,
  });
  const [showManageXpModal, setShowManageXpModal] = useState(false);
  const [showManageHpModal, setShowManageHpModal] = useState(false);

  function onApplyXpChange(xp: number) {
    updateXp({ xp });
  }

  function onApplyHpChange(healthPoints: HealthPoints) {
    updateHp(healthPoints);
  }

  return (
    <div className="mb-5 border-b border-b-black pb-5 md:flex md:items-center">
      <div className="md:flex-1 md:pr-[30px]">
        <div className="mb-5 flex  items-center border-b border-b-[#f1f1f1] pb-5 md:mb-0 md:flex-col md:items-start md:border-b-0 md:pb-0">
          <div className="flex-1 text-[15px] leading-6">
            <div className="font-roboto-condensed text-xl font-bold">
              {t("characterLevel")}: {character?.level}
            </div>
          </div>
          {character?.preferences.advancementType === AdvancementType.XP ? (
            <div>
              <a
                className="cursor-pointer text-[#1c9aef] no-underline"
                onClick={() => setShowManageXpModal(true)}
              >
                {t("manageXp")}
              </a>
            </div>
          ) : (
            <div className="font-roboto-condensed">
              {t("milestoneAdvancement")}
            </div>
          )}
        </div>
      </div>
      <div className="md:max-w-[60%]">
        <div className="flex md:m-0 md:items-center md:rounded-[3px] md:border md:border-[#e1e1e1] md:bg-white md:p-2.5 ">
          <div className="mr-[15px] flex-1">
            <div>
              <span className="mr-[7px] font-roboto-condensed font-bold">
                {t("maxHitPoints")}:
              </span>
              <span>{getMaxHitPoints(character)}</span>
            </div>
            <div>
              <span className="mr-[7px] font-roboto-condensed font-bold">
                {t("hitDice")}:
              </span>
              <span>{character?.hitDice.join(" + ")}</span>
            </div>
          </div>
          <div>
            <button
              className="m-0 inline-block cursor-pointer rounded-[3px] border border-transparent bg-[#1c9aef] px-[15px] py-[9px]  align-baseline font-roboto-condensed text-[10px] uppercase leading-normal  text-white transition-all duration-[50ms]"
              type="button"
              onClick={() => setShowManageHpModal(true)}
            >
              <span>{t("manageHp")}</span>
            </button>
          </div>
        </div>
      </div>
      <ManageXpModal
        currentXp={character?.xp}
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
    </div>
  );
}

export default FeatureSelection;
