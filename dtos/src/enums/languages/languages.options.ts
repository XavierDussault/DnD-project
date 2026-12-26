import { Choices } from "~dtos/dto/character-dto";
import { OptionGroup } from "~dtos/types/options.type";
import { CHOOSABLE_LANGUAGES } from "./languages";

export function getLanguagesChoices(
  section: keyof Choices,
  times: number,
): OptionGroup {
  return {
    section,
    type: "languages",
    isInfinite: false,
    options: CHOOSABLE_LANGUAGES.map((language) => ({
      value: language.name,
      text: language.name,
    })),
    upgrades: { level: 0, times },
  };
}
