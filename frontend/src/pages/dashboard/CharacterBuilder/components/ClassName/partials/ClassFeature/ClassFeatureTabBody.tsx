import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import useCharacterClassFeatures from "@/pages/dashboard/Characters/hooks/useCharacterClassFeatures";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ClassFeature from "../../ClassFeature";
import { useCharacterClassContext } from "../hooks/useCharacterClassContext";

function ClassFeatureTabBody() {
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const CLASS_MODAL_FEATURES_TEXT = t("classModal.features", {
    returnObjects: true,
  }) as ClassModalText["features"];

  const [lockedFeaturesOpen, setLockedFeaturesOpen] = useState(false);

  const { character, classLevel, referenceClass, subClass } =
    useCharacterClassContext();
  const classFeaturesByClass = useCharacterClassFeatures(character, {
    classLevel,
    subClass,
    characterClass: referenceClass,
  });
  const classFeatures = classFeaturesByClass.get(
    referenceClass?.type ?? classLevel.name,
  );
  const unlockedFeatures = classFeatures?.unlockedFeatures ?? [];
  const lockedFeatures = classFeatures?.lockedFeatures ?? [];

  return (
    character && (
      <div className="flex flex-col gap-2">
        {classFeatures?.hpFeature && (
          <ClassFeature
            lang={i18n.language}
            text={CLASS_MODAL_FEATURES_TEXT}
            feature={classFeatures.hpFeature}
          />
        )}
        {classFeatures?.proficiencyFeature && (
          <ClassFeature
            characterClassName={referenceClass?.type}
            lang={i18n.language}
            text={CLASS_MODAL_FEATURES_TEXT}
            feature={classFeatures.proficiencyFeature}
            optionsGroup={classFeatures.proficiencyFeature.options}
          />
        )}
        {unlockedFeatures.map((feature) => (
          <ClassFeature
            characterClassName={referenceClass?.type}
            key={`${feature.name}${feature.level}`}
            lang={i18n.language}
            text={CLASS_MODAL_FEATURES_TEXT}
            feature={feature}
            optionsGroup={feature.options}
          />
        ))}

        <div className="mt-3.75 ">
          <div className="my-1.25 mx-0 flex items-center font-bold">
            <div className="font-roboto-condensed text-base">
              {t("availableLater")} ({lockedFeatures.length})
            </div>
            <div
              className={`ml-2 size-4 min-w-4 cursor-pointer bg-transparent bg-charsheet-atlas bg-cover ${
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
