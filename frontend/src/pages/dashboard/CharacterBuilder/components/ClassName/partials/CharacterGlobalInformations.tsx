import useCharacterEquippedItems from "@/pages/dashboard/Characters/hooks/useCharacterEquippedItems";
import { getMaxHitPoints } from "@/pages/dashboard/Characters/utils/healthUtils";
import { getLevelSum } from "@/pages/dashboard/Characters/utils/utils";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { Character } from "~dtos/dto/character-dto";
import { AdvancementType } from "~dtos/enums/advancement-type";

interface Props {
  readonly character: Character;
  readonly setShowManageXpModal: (show: boolean) => void;
  readonly setShowManageHpModal: (show: boolean) => void;
}

export default function CharacterGlobalInformations({
  character,
  setShowManageXpModal,
  setShowManageHpModal,
}: Props) {
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });
  const levelSum = getLevelSum(character);

  const hasMoreLevels = character && levelSum > character?.maxLevel;

  const hasLessLevels = character && levelSum < character?.maxLevel;

  const levelDiff =
    (character && Math.abs(levelSum - character?.maxLevel)) ?? 0;
  const { equippedItems } = useCharacterEquippedItems(character);

  return (
    <div className="mb-5 border-b border-b-black pb-5 md:flex md:items-center">
      <div className="md:pr-7.5 md:flex-1">
        <div className="mb-5 flex  items-center border-b border-b-[#f1f1f1] pb-5 md:mb-0 md:flex-col md:items-start md:border-b-0 md:pb-0">
          <div className="inline-flex flex-1 text-[15px] font-bold leading-6">
            <div className="font-roboto-condensed text-xl">
              {t("characterLevel")}: {levelSum}
            </div>
            {levelDiff !== 0 && (
              <span
                className={clsx([
                  "ml-0.75 -mt-1.25 inline-block align-top text-sm",
                  hasMoreLevels ? "text-[#d24040]" : "",
                  hasLessLevels ? "text-[#40d250]" : "",
                ])}
              >
                <span
                  className={clsx([
                    "size-4.5 mr-0.5 inline-block bg-transparent bg-cover bg-no-repeat align-middle",
                    hasMoreLevels ? "bg-downgrade-icon" : "",
                    hasLessLevels ? "bg-upgrade-icon" : "",
                  ])}
                ></span>
                <span>{levelDiff}</span>
              </span>
            )}
          </div>
          {character.preferences.advancementType === AdvancementType.XP ? (
            <div>
              <div
                className="cursor-pointer text-[#1c9aef] no-underline"
                onClick={() => setShowManageXpModal(true)}
                onKeyDown={(e) =>
                  handleKeyboardEvent(e, () => setShowManageXpModal(true))
                }
                tabIndex={0}
                role="button"
              >
                {t("manageXp")}
              </div>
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
          <div className="mr-3.75 flex-1">
            <div>
              <span className="mr-1.75 font-roboto-condensed font-bold">
                {t("maxHitPoints")}:
              </span>
              <span>{getMaxHitPoints(character, equippedItems)}</span>
            </div>
            <div>
              <span className="mr-1.75 font-roboto-condensed font-bold">
                {t("hitDice")}:
              </span>
              <span>{character.hitDice.join(" + ")}</span>
            </div>
          </div>
          <div>
            <button
              className="px-3.75 py-2.25 duration-50 m-0 inline-block cursor-pointer rounded-[3px] border border-transparent  bg-[#1c9aef] align-baseline font-roboto-condensed text-[10px] uppercase leading-normal text-white transition-all"
              type="button"
              onClick={() => setShowManageHpModal(true)}
            >
              <span>{t("manageHp")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
