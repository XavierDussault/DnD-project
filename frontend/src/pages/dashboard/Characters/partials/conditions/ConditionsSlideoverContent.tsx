import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Condition } from "~dtos/enums/conditions";
import useCharacterSheet from "../../hooks/useCharacterSheet";
import CharacterCondition from "./CharacterCondition";
import ExhaustionSection from "./ExhaustionSection";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["conditions"];
}

export default function ConditionsSlideoverContent({
  characterSheet,
  text,
}: Props) {
  const { updateSheet } = useCharacterSheet(characterSheet.id);

  const updateCharacterSheet = (
    section: keyof typeof characterSheet.conditions,
    value: boolean | number,
  ) => {
    if (value !== characterSheet.conditions[section]) {
      updateSheet({
        conditions: {
          [section]: value,
        },
      });
    }
  };

  return (
    <>
      <div>
        {Object.values(Condition)
          .sort((a, b) =>
            text.conditionNames[a].localeCompare(text.conditionNames[b]),
          )
          .map((condition) => (
            <CharacterCondition
              key={condition}
              condition={condition}
              text={text}
              updateCondition={(value) => {
                updateCharacterSheet(condition, value);
              }}
              isActive={characterSheet.conditions[condition]}
            />
          ))}
      </div>
      <ExhaustionSection
        characterSheet={characterSheet}
        text={text}
        updateCondition={(value) => {
          updateCharacterSheet("exhaustionLevel", value);
        }}
      />
    </>
  );
}
