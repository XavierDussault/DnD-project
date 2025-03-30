import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import ManageXpModal from "./partials/XPModal/ManageXpModal";
import { useTranslation } from "react-i18next";
import ManageXpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageXpModalText";
import { useState } from "react";
import {
  findMatchingClass,
  getMaxHitPoints,
} from "@/pages/dashboard/Characters/utils/utils";
import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import ManageHpModal from "./partials/HpModal/ManageHpModal";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { HealthPoints } from "~dtos/dto/character-dto";
import ClassManageHeader from "./ClassManageHeader";
import {
  buildHpFeature,
  buildProficiencyFeature,
  mapAndSortClassFeatures,
} from "./utils/utils";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import ClassFeature from "./ClassFeature";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import { Tab } from "@/components/Base/Headless";
import { UpdateClassLevelRequest } from "~dtos/requests/character/update-class-level-request";
import { ClassName } from "~dtos/enums/class-name";
import ConfirmDeleteModal from "@/components/Modal/ConfirmDeleteModal";
import ConfirmDeleteModalText from "@/locales/interfaces/Modals/ConfirmDeleteModalText";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { Feature } from "~dtos/constants/classes/character-class";
import ClassTableComponent from "./ClassTableComponent";
import { recalculateOptions } from "./utils/optionsUtils";

interface Props {
  readonly characterId?: string;
}

function FeatureSelection({ characterId = "" }: Props) {
  const {
    character,
    updateXp,
    updateHp,
    updateClassLevel,
    removeClass,
    updateChoice,
  } = useCharacter(characterId);
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });
  const CLASS_MODAL_FEATURES_TEXT: ClassModalText["features"] = t(
    "classModal.features",
    {
      returnObjects: true,
    },
  );

  const XP_MODAL_TEXT: ManageXpModalText = t("xpModal", {
    returnObjects: true,
  });
  const HP_MODAL_TEXT: ManageHpModalText = t("hpModal", {
    returnObjects: true,
  });

  const DELETE_MODAL_TEXT: ConfirmDeleteModalText = t("removeClassModal", {
    returnObjects: true,
  });

  const CLASSNAMES: CharacterClassText = t("classNames", {
    returnObjects: true,
  });

  const tabsText: BuilderClassNameText["tabs"] = t("tabs", {
    returnObjects: true,
  });

  const PROFICIENCY_TEXT: BuilderClassNameText["proficiencies"] = t(
    "proficiencies",
    {
      returnObjects: true,
    },
  );

  const [showManageXpModal, setShowManageXpModal] = useState(false);
  const [showManageHpModal, setShowManageHpModal] = useState(false);
  const [showRemoveClassModal, setShowRemoveClassModal] = useState(false);
  const [selectedClassName, setSelectedClassName] = useState<ClassName>();
  const [lockedFeaturesOpen, setLockedFeaturesOpen] = useState(false);

  function onApplyXpChange(xp: number) {
    updateXp({ xp });
  }

  function onApplyHpChange(healthPoints: HealthPoints) {
    updateHp(healthPoints);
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
      </div>
      {character?.classes.map((classLevel, index) => {
        const characterClass = findMatchingClass(classLevel);
        const sortedFeatures = characterClass
          ? mapAndSortClassFeatures(characterClass.features)
          : [];
        const unlockedFeatures = sortedFeatures.filter(
          (feature) => feature.level <= classLevel.level,
        );

        const lockedFeatures = sortedFeatures.filter(
          (feature) => !unlockedFeatures.includes(feature),
        );

        const hasSpellCasting = unlockedFeatures.find(
          (feature) =>
            feature.name === ClassFeatureName.SPELLCASTING ||
            feature.name === ClassFeatureName.PACT_MAGIC,
        );

        const hpfeature = buildHpFeature(CLASSNAMES, characterClass);
        const proficiencyfeature = buildProficiencyFeature(
          PROFICIENCY_TEXT,
          i18n.language,
          characterClass,
        );

        return (
          <div
            key={classLevel.name}
            className="border-b border-b-[#f1f1f1] my-5 pb-1 relative"
          >
            <ClassManageHeader
              classNames={CLASSNAMES}
              characterClass={characterClass}
              levelLabel={t("level")}
              index={index}
              onApplyUpdate={(request: UpdateClassLevelRequest) => {
                updateClassLevel(request);
              }}
              onRemoveClass={() => {
                setShowRemoveClassModal(true);
                characterClass && setSelectedClassName(characterClass?.type);
              }}
            />
            {characterClass?.table && (
              <ClassTableComponent
                classTable={characterClass?.table}
                lang={i18n.language}
              />
            )}

            <div>
              <div className=" mb-[15px]">
                <Tab.Group>
                  <div className="flex flex-col px-4">
                    <div className="mb-4 items-center gap-3.5 px-3 py-2">
                      <div>
                        <Tab.List variant="link-tabs">
                          <Tab className=" flex-none">
                            <Tab.Button className="py-2" as="button">
                              {tabsText.classFeatures}
                            </Tab.Button>
                          </Tab>
                          {hasSpellCasting && (
                            <Tab className="flex-none">
                              <Tab.Button className="py-2" as="button">
                                {tabsText.spells}
                              </Tab.Button>
                            </Tab>
                          )}
                        </Tab.List>
                      </div>
                    </div>
                    <Tab.Panels>
                      <Tab.Panel className="leading-relaxed">
                        <div>
                          {hpfeature && (
                            <ClassFeature
                              lang={i18n.language}
                              text={CLASS_MODAL_FEATURES_TEXT}
                              feature={hpfeature}
                            />
                          )}
                          {proficiencyfeature && (
                            <ClassFeature
                              characterClassName={characterClass?.type}
                              lang={i18n.language}
                              text={CLASS_MODAL_FEATURES_TEXT}
                              feature={proficiencyfeature}
                              optionsGroup={proficiencyfeature.options}
                              character={character}
                              onSelectionChange={(
                                updateChoiceRequest: UpdateChoiceRequest,
                              ) => updateChoice(updateChoiceRequest)}
                            />
                          )}
                          {unlockedFeatures?.map((feature: Feature) => {
                            const recalculatedOptions = recalculateOptions(
                              character,
                              feature.name,
                              feature.options,
                            );

                            return (
                              <ClassFeature
                                characterClassName={characterClass?.type}
                                key={`${feature.name}${feature.level}`}
                                lang={i18n.language}
                                text={CLASS_MODAL_FEATURES_TEXT}
                                feature={feature}
                                optionsGroup={recalculatedOptions}
                                character={character}
                                onSelectionChange={(
                                  updateChoiceRequest: UpdateChoiceRequest,
                                ) => updateChoice(updateChoiceRequest)}
                              />
                            );
                          })}

                          <div className="mt-[15px] ">
                            <div className="items-center flex font-bold my-[5px] mx-0">
                              <div className="font-roboto-condensed text-base">
                                {t("availableLater")} ({lockedFeatures.length})
                              </div>
                              <div
                                className={`bg-transparent bg-charsheet-atlas bg-cover size-4 ml-2 min-w-4 cursor-pointer ${
                                  lockedFeaturesOpen
                                    ? "[background-position-x:-17px]"
                                    : "[background-position-x:0px]"
                                }`}
                                onClick={() =>
                                  setLockedFeaturesOpen(!lockedFeaturesOpen)
                                }
                              ></div>
                            </div>
                            {lockedFeaturesOpen && (
                              <div>
                                {lockedFeatures.map((feature) => (
                                  <ClassFeature
                                    key={`${feature.name}${feature.level}`}
                                    lang={i18n.language}
                                    text={CLASS_MODAL_FEATURES_TEXT}
                                    feature={feature}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </Tab.Panel>
                      <Tab.Panel className="leading-relaxed"></Tab.Panel>
                    </Tab.Panels>
                  </div>
                </Tab.Group>
              </div>
            </div>
          </div>
        );
      })}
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
      <ConfirmDeleteModal
        text={DELETE_MODAL_TEXT}
        showDeleteModal={showRemoveClassModal}
        setConfirmDelete={() => {
          selectedClassName && removeClass({ className: selectedClassName });
        }}
        setShowDeleteModal={setShowRemoveClassModal}
      />
    </>
  );
}

export default FeatureSelection;
