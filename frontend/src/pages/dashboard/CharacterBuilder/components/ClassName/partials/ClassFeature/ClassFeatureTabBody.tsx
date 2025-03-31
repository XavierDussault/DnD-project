import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { Feature } from "~dtos/constants/classes/character-class";
import { recalculateOptions } from "../../utils/optionsUtils";
import { findReferenceClass } from "~dtos/constants/classes/utils/utils";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import {
  buildHpFeature,
  buildProficiencyFeature,
  mapAndSortClassFeatures,
} from "../../utils/utils";
import ClassFeature from "../../ClassFeature";

interface Props {
  readonly characterId?: string;
  readonly character?: Character;
  readonly classLevel: ClassLevel;
}

function ClassFeatureTabBody({
  characterId = "",
  character = undefined,
  classLevel,
}: Props) {
  const { updateChoice } = useCharacter(characterId);
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const CLASSNAMES: CharacterClassText = t("classNames", {
    returnObjects: true,
  });

  const CLASS_MODAL_FEATURES_TEXT: ClassModalText["features"] = t(
    "classModal.features",
    {
      returnObjects: true,
    },
  );

  const PROFICIENCY_TEXT: BuilderClassNameText["proficiencies"] = t(
    "proficiencies",
    {
      returnObjects: true,
    },
  );

  const [lockedFeaturesOpen, setLockedFeaturesOpen] = useState(false);

  const characterClass = findReferenceClass(
    classLevel.name,
    classLevel.edition,
  );
  const sortedFeatures = characterClass
    ? mapAndSortClassFeatures(characterClass.features)
    : [];
  const unlockedFeatures = sortedFeatures.filter(
    (feature) => feature.level <= classLevel.level,
  );

  const lockedFeatures = sortedFeatures.filter(
    (feature) => !unlockedFeatures.includes(feature),
  );

  const hpfeature = buildHpFeature(CLASSNAMES, characterClass);
  const proficiencyfeature = buildProficiencyFeature(
    PROFICIENCY_TEXT,
    i18n.language,
    characterClass,
  );

  return (
    character && (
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
            onSelectionChange={(updateChoiceRequest: UpdateChoiceRequest) =>
              updateChoice(updateChoiceRequest)
            }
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
              onSelectionChange={(updateChoiceRequest: UpdateChoiceRequest) =>
                updateChoice(updateChoiceRequest)
              }
            />
          );
        })}

        <div className="mt-[15px] ">
          <div className="mx-0 my-[5px] flex items-center font-bold">
            <div className="font-roboto-condensed text-base">
              {t("availableLater")} ({lockedFeatures.length})
            </div>
            <div
              className={`bg-transparent bg-charsheet-atlas bg-cover size-4 ml-2 min-w-4 cursor-pointer ${
                lockedFeaturesOpen
                  ? "[background-position-x:-17px]"
                  : "[background-position-x:0px]"
              }`}
              onClick={() => setLockedFeaturesOpen(!lockedFeaturesOpen)}
              role="switch"
              aria-checked={lockedFeaturesOpen}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLockedFeaturesOpen(!lockedFeaturesOpen);
                }
              }}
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
    )
  );
}

export default ClassFeatureTabBody;
