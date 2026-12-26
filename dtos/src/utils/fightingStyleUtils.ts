import {
  ALL_FIGHTING_STYLES,
  FightingStyle,
} from "~dtos/constants/fighting-style";
import { Character } from "~dtos/dto/character-dto";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { getChosenOptions } from "./commonUtils";

export function getChosenFightingStyles(
  character: Pick<Character, "choices">,
): FightingStyle[] {
  const chosenStyles = getChosenOptions(
    character,
    ClassFeatureName.FIGHTING_STYLE,
  );
  return ALL_FIGHTING_STYLES.filter(({ name }) => chosenStyles.has(name));
}

export function getFightingStyleChoice(
  { choices }: Pick<Character, "choices">,
  className: ClassName,
) {
  return choices.classSelection.find(({ id }) =>
    id.startsWith(
      `fightingStyle.${className}.${ClassFeatureName.FIGHTING_STYLE}.`,
    ),
  );
}

export function getFightingStyleCantripClass(
  styleName?: string,
): ClassName | undefined {
  return ALL_FIGHTING_STYLES.find(({ name }) => name === styleName)
    ?.cantripClass;
}

export function isFightingStyleCantripChoice(choiceId: string): boolean {
  const [type, , featureName] = choiceId.split(".");
  return type === "spell" && featureName === ClassFeatureName.FIGHTING_STYLE;
}
