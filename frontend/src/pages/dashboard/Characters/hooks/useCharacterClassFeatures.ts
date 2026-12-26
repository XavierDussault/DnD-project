import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import { recalculateClassOptions } from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/classOptionsUtils";
import {
  buildHpFeature,
  buildProficiencyFeature,
  mapAndSortClassFeatures,
} from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/classUtils";
import useCharacterClasses from "@/pages/dashboard/Characters/hooks/useCharacterClasses";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import {
  CharacterClass,
  Feature,
  SubClass,
} from "~dtos/types/character-class.type";
import { getGrantedClassProficiencies } from "~dtos/utils/classProficiencyUtils";

interface ClassContext {
  readonly classLevel: ClassLevel;
  readonly characterClass?: CharacterClass;
  readonly subClass?: SubClass;
}

interface ClassFeatures {
  readonly classLevel: ClassLevel;
  readonly characterClass: CharacterClass;
  readonly sortedFeatures: Feature[];
  readonly unlockedFeatures: Feature[];
  readonly lockedFeatures: Feature[];
  readonly hpFeature?: Feature;
  readonly proficiencyFeature?: Feature;
  readonly features: Feature[];
}

export default function useCharacterClassFeatures(
  character: Character,
  classContext?: ClassContext,
) {
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });
  const classNames = t("classNames", {
    returnObjects: true,
  }) as CharacterClassText;
  const proficienciesText = t("proficiencies", {
    returnObjects: true,
  }) as BuilderClassNameText["proficiencies"];
  const characterClasses = useCharacterClasses(character);

  const overrideClassLevel = classContext?.classLevel;
  const overrideCharacterClass = classContext?.characterClass;
  const overrideSubClass = classContext?.subClass;
  const hasOverrideContext = classContext !== undefined;

  return useMemo(() => {
    const classes: ClassContext[] = hasOverrideContext
      ? [
          {
            classLevel: overrideClassLevel!,
            characterClass: overrideCharacterClass,
            subClass: overrideSubClass,
          },
        ]
      : characterClasses;
    const classFeaturesByClass = new Map<ClassName, ClassFeatures>();

    classes.forEach(({ classLevel, characterClass, subClass }) => {
      if (!characterClass) {
        return;
      }

      const subclassFeatures = subClass?.features ?? [];
      const sortedFeatures = mapAndSortClassFeatures(
        characterClass.features.concat(subclassFeatures),
        subclassFeatures,
      );
      const unlockedFeatures = sortedFeatures
        .filter((feature) => feature.level <= classLevel.level)
        .map((feature) => ({
          ...feature,
          options: recalculateClassOptions(
            character,
            classLevel,
            feature.name,
            feature.options,
          ),
        }));
      const lockedFeatures = sortedFeatures.filter(
        (feature) => feature.level > classLevel.level,
      );
      const hpFeature = buildHpFeature(classNames, characterClass);
      const proficiencyFeature = buildProficiencyFeature(
        proficienciesText,
        i18n.language,
        {
          ...characterClass,
          proficiencies: getGrantedClassProficiencies(
            hasOverrideContext ? [] : character?.classes ?? [],
            characterClass,
          ),
        },
      );
      const features = [
        hpFeature,
        proficiencyFeature,
        ...unlockedFeatures,
      ].filter((feature): feature is Feature => feature !== undefined);

      classFeaturesByClass.set(characterClass.type, {
        classLevel,
        characterClass,
        sortedFeatures,
        unlockedFeatures,
        lockedFeatures,
        hpFeature,
        proficiencyFeature,
        features,
      });
    });

    return classFeaturesByClass;
  }, [
    character,
    characterClasses,
    hasOverrideContext,
    overrideCharacterClass,
    overrideClassLevel,
    overrideSubClass,
    classNames,
    i18n.language,
    proficienciesText,
  ]);
}
