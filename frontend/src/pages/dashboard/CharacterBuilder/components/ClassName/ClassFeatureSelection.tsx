import Loading from "@/components/Loading";
import ConfirmDeleteModal from "@/components/Modal/ConfirmDeleteModal";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import ManageXpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageXpModalText";
import ConfirmDeleteModalText from "@/locales/interfaces/Modals/ConfirmDeleteModalText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useCharacterClass from "@/pages/dashboard/Characters/hooks/useCharacterClass";
import { getMaxHitPoints } from "@/pages/dashboard/Characters/utils/utils";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HealthPoints } from "~dtos/dto/character-dto";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { UpdateClassLevelRequest } from "~dtos/requests/character/update-class-level-request";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import { getLevelSum } from "../../../Characters/utils/utils";
import ClassFeatureSelectionTabGroup from "./ClassFeatureSelectionTabGroup";
import ClassManageHeader from "./ClassManageHeader";
import ClassTableComponent from "./ClassTableComponent";
import { CharacterClassProvider } from "./partials/context/CharacterClassContext";
import ManageHpModal from "./partials/HpModal/ManageHpModal";
import ManageXpModal from "./partials/XPModal/ManageXpModal";
import { mapAndSortClassFeatures } from "./utils/classUtils";

interface Props {
  readonly characterId?: string;
}

function ClassFeatureSelection({ characterId = "" }: Props) {
  const { character, updateXp, updateHp, isPending } =
    useCharacter(characterId);

  const { updateClassLevel, removeClass } = useCharacterClass(characterId);
  const { t, i18n } = useTranslation("characterBuilder", {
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

  const tabsText = t("tabs", {
    returnObjects: true,
  }) as BuilderClassNameText["tabs"];

  const [showManageXpModal, setShowManageXpModal] = useState(false);
  const [showManageHpModal, setShowManageHpModal] = useState(false);
  const [showRemoveClassModal, setShowRemoveClassModal] = useState(false);
  const [selectedClassName, setSelectedClassName] = useState<ClassName>();

  function onApplyXpChange(xp: number) {
    updateXp({ xp });
  }

  function onApplyHpChange(healthPoints: HealthPoints) {
    updateHp(healthPoints);
  }

  const levelSum = getLevelSum(character);

  const hasMoreLevels = character && levelSum > character?.maxLevel;

  const hasLessLevels = character && levelSum < character?.maxLevel;

  const levelDiff =
    (character && Math.abs(levelSum - character?.maxLevel)) ?? 0;

  if (isPending) {
    return <Loading />;
  }

  return (
    character && (
      <>
        <div className="mb-5 border-b border-b-black pb-5 md:flex md:items-center">
          <div className="md:flex-1 md:pr-7.5">
            <div className="mb-5 flex  items-center border-b border-b-[#f1f1f1] pb-5 md:mb-0 md:flex-col md:items-start md:border-b-0 md:pb-0">
              <div className="flex-1 text-[15px] leading-6 font-bold inline-flex">
                <div className="font-roboto-condensed text-xl">
                  {t("characterLevel")}: {levelSum}
                </div>
                {levelDiff !== 0 && (
                  <span
                    className={clsx([
                      "inline-block text-sm ml-0.75 -mt-1.25 align-top",
                      hasMoreLevels ? "text-[#d24040]" : "",
                      hasLessLevels ? "text-[#40d250]" : "",
                    ])}
                  >
                    <span
                      className={clsx([
                        "bg-transparent bg-no-repeat bg-cover inline-block size-4.5 align-middle mr-0.5",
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
                  <span>{getMaxHitPoints(character)}</span>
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
                  className="m-0 inline-block cursor-pointer rounded-[3px] border border-transparent bg-[#1c9aef] px-3.75 py-2.25  align-baseline font-roboto-condensed text-[10px] uppercase leading-normal text-white transition-all duration-50"
                  type="button"
                  onClick={() => setShowManageHpModal(true)}
                >
                  <span>{t("manageHp")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        {character.classes.map((classLevel, index) => {
          const characterClass = findReferenceClass(
            classLevel.name,
            classLevel.edition,
          );

          const subClassName =
            character.choices.classSelection.find((choice) =>
              choice.id.includes("subclass."),
            )?.value ?? undefined;

          const subClass = characterClass?.subclasses.find(
            (characterSubclass) => characterSubclass?.name === subClassName,
          );

          const subclassFeatures = subClass?.features ?? [];

          const sortedFeatures = characterClass
            ? mapAndSortClassFeatures(
                characterClass.features.concat(subclassFeatures),
                subclassFeatures,
              )
            : [];

          const unlockedFeatures = sortedFeatures.filter(
            (feature) => feature.level <= classLevel.level,
          );

          const hasSpellCasting =
            unlockedFeatures.some(
              (feature) =>
                feature.name === ClassFeatureName.SPELLCASTING ||
                feature.name === ClassFeatureName.PACT_MAGIC,
            ) || character.spells.length > 0;

          return (
            <div
              key={classLevel.name}
              className="border-b border-b-[#f1f1f1] my-5 pb-1 relative"
            >
              <ClassManageHeader
                classNames={CLASSNAMES}
                character={character}
                characterClass={characterClass}
                levelLabel={t("level")}
                index={index}
                onApplyUpdate={(request: UpdateClassLevelRequest) => {
                  updateClassLevel(request);
                }}
                onRemoveClass={() => {
                  setSelectedClassName(classLevel.name);
                  setShowRemoveClassModal(true);
                }}
              />
              {(characterClass?.table || subClass?.table) && (
                <div className="flex  flex-col gap-2">
                  {characterClass?.table && (
                    <ClassTableComponent
                      classTable={characterClass?.table}
                      lang={i18n.language}
                    />
                  )}
                  {subClass?.table && (
                    <ClassTableComponent
                      classTable={subClass?.table}
                      lang={i18n.language}
                    />
                  )}
                </div>
              )}

              <CharacterClassProvider
                character={character}
                classLevel={classLevel}
              >
                <ClassFeatureSelectionTabGroup
                  tabsText={tabsText}
                  hasSpellCasting={hasSpellCasting}
                />
              </CharacterClassProvider>
            </div>
          );
        })}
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
              removeClass({ className: selectedClassName });
              setSelectedClassName(undefined);
              setShowRemoveClassModal(false);
            }
          }}
          setShowDeleteModal={setShowRemoveClassModal}
        />
      </>
    )
  );
}

export default ClassFeatureSelection;
