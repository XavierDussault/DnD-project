import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import { applyChosenOptionEffects } from "~dtos/utils/optionEffectsUtils";
import { mapAndSortClassFeatures } from "../../CharacterBuilder/components/ClassName/utils/classUtils";

export default function useCharacterClasses(character: Character) {
  return useMemo(
    () =>
      character.classes.map((classLevel) => {
        const characterClass = findReferenceClass(
          classLevel.name,
          classLevel.edition,
        );

        const subClassName =
          character.choices.classSelection.find((choice) =>
            choice.id.includes(`subclass.${classLevel.name}`),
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

        const unlockedFeatures = sortedFeatures
          .filter((feature) => feature.level <= classLevel.level)
          .map((feature) => applyChosenOptionEffects(feature, character));

        const hasSpellCasting =
          unlockedFeatures.some(
            (feature) =>
              feature.name === ClassFeatureName.SPELLCASTING ||
              feature.name === ClassFeatureName.PACT_MAGIC,
          ) || character.spells.length > 0;

        return {
          classLevel,
          characterClass,
          subClass,
          sortedFeatures,
          unlockedFeatures,
          hasSpellCasting,
        };
      }),
    [character],
  );
}
