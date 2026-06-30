import Blinded from "@/assets/icons/conditions/Blinded.svg?react";
import Charmed from "@/assets/icons/conditions/Charmed.svg?react";
import Deafened from "@/assets/icons/conditions/Deafened.svg?react";
import Frightened from "@/assets/icons/conditions/Frightened.svg?react";
import Grappled from "@/assets/icons/conditions/Grappled.svg?react";
import Incapacitated from "@/assets/icons/conditions/Incapacitated.svg?react";
import Invisible from "@/assets/icons/conditions/Invisible.svg?react";
import Paralyzed from "@/assets/icons/conditions/Paralyzed.svg?react";
import Petrified from "@/assets/icons/conditions/Petrified.svg?react";
import Poisoned from "@/assets/icons/conditions/Poisoned.svg?react";
import Prone from "@/assets/icons/conditions/Prone.svg?react";
import Restrained from "@/assets/icons/conditions/Restrained.svg?react";
import Stunned from "@/assets/icons/conditions/Stunned.svg?react";
import Unconscious from "@/assets/icons/conditions/Unconscious.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { ComponentType, SVGProps } from "react";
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
  const conditionsIcons: Record<
    Condition,
    ComponentType<SVGProps<SVGSVGElement>>
  > = {
    [Condition.BLINDED]: Blinded,
    [Condition.CHARMED]: Charmed,
    [Condition.DEAFENED]: Deafened,
    [Condition.FRIGHTENED]: Frightened,
    [Condition.GRAPPLED]: Grappled,
    [Condition.INCAPACITATED]: Incapacitated,
    [Condition.INVISIBLE]: Invisible,
    [Condition.PARALYZED]: Paralyzed,
    [Condition.PETRIFIED]: Petrified,
    [Condition.POISONED]: Poisoned,
    [Condition.PRONE]: Prone,
    [Condition.RESTRAINED]: Restrained,
    [Condition.STUNNED]: Stunned,
    [Condition.UNCONSCIOUS]: Unconscious,
  };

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
              icon={conditionsIcons[condition]}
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
