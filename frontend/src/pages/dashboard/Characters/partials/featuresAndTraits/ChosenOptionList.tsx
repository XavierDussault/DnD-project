import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import { translateOptionText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
import { buildClassOptionId } from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/classOptionsUtils";
import { buildSpeciesOptionId } from "@/pages/dashboard/CharacterBuilder/components/Species/utils/speciesOptionsUtils";
import { Character } from "~dtos/dto/character-dto";
import { OptionGroup } from "~dtos/types/options.type";
import { BackendFeatureOwner } from "~dtos/utils/actionsUtils";

interface Props {
  readonly character: Character;
  readonly owner: BackendFeatureOwner;
  readonly optionGroups: OptionGroup[];
  readonly section: string;
  readonly text: CharacterFeaturesText;
}
export default function ChosenOptionList({
  character,
  owner,
  optionGroups,
  section,
  text,
}: Props) {
  const options: string[] = [];

  let optionGroupOffset = 0;
  if (owner.kind === "classFeat") {
    optionGroupOffset = (owner.feature.options?.length ?? 0) + 1;
  } else if (owner.kind === "speciesFeat") {
    optionGroupOffset = owner.feature.options?.length ?? 0;
  }

  optionGroups.forEach((optionGroup, groupIndex) => {
    Array.from({ length: optionGroup.upgrades.times }).forEach((_, index) => {
      const optionIndex = groupIndex + optionGroupOffset;
      let choiceId: string;

      if (owner.kind === "characterFeat") {
        choiceId = `${optionGroup.type}.characterFeat.${groupIndex}.${index}`;
      } else if (owner.kind === "classFeature" || owner.kind === "classFeat") {
        choiceId = buildClassOptionId(
          optionGroup,
          owner.characterClassName,
          owner.feature.name,
          optionIndex,
          index,
        );
      } else {
        choiceId = buildSpeciesOptionId(
          optionGroup,
          owner.characterSpecies,
          owner.feature.name,
          optionIndex,
          index,
        );
      }

      const choiceSource = character.choices[optionGroup.section];
      const selectedChoice = choiceSource.find(
        (choice) => choice.id === choiceId,
      );

      if (!selectedChoice?.value) {
        options.push(text.noChoiceMade);
        return;
      }

      const selectedOption = optionGroup.options.find(
        (option) => option.value === selectedChoice.value,
      );
      const translationSection =
        section === "characterFeat" ? optionGroup.section : section;
      const translatedOption = translateOptionText(
        optionGroup.type,
        selectedChoice.value,
        translationSection,
      );
      options.push(
        section === "species" || section === "characterFeat"
          ? translatedOption
          : selectedOption?.text ?? translatedOption,
      );
    });
  });

  return (
    <div className="my-1.25 pt-1.25 ml-1 border-l-[3px] border-[#d8d8d8] pl-2">
      <div>
        {options.map((opt, index) => (
          <div key={`${opt}-${index}`}>{opt}</div>
        ))}
      </div>
    </div>
  );
}
