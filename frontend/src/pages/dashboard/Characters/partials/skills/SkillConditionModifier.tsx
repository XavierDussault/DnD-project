import ConditionText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ConditionText";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Condition } from "~dtos/enums/conditions";
import { SkillName } from "~dtos/enums/skill-name";
import useCharacterConditions from "../../hooks/useCharacterConditions";
import { getSkillModifierText } from "../../utils/skillsUtils";
import SkillModifierRow from "../skillStatus/SkillModifierRow";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly conditionNames: ConditionText;
  readonly exhaustionLevelSource: (level: number) => string;
  readonly lang: string;
}

export default function SkillConditionModifier({
  characterSheet,
  conditionNames,
  exhaustionLevelSource,
  lang,
}: Props) {
  const { activeConditions, exhaustionLevel } =
    useCharacterConditions(characterSheet);
  const disadvantageConditions = activeConditions.filter((condition) =>
    [Condition.FRIGHTENED, Condition.POISONED].includes(condition),
  );

  return (
    <>
      {disadvantageConditions.map((condition) => {
        const skillModifierText =
          condition === Condition.FRIGHTENED
            ? getSkillModifierText(lang, {
                name: SkillName.ACROBATICS,
                en: "While source of fear is within sight",
                fr: "Lorsque la source de la peur est dans le champ de vision",
              })
            : null;
        return (
          <SkillModifierRow
            key={`condition-modifier-${condition}`}
            hasAdvantage={false}
            label={skillModifierText}
            source={conditionNames[condition] ?? condition}
            displaySource
          />
        );
      })}
      {exhaustionLevel > 0 && (
        <SkillModifierRow
          hasAdvantage={false}
          source={exhaustionLevelSource(exhaustionLevel)}
          displaySource
        />
      )}
    </>
  );
}
