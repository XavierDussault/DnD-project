import { CHOOSABLE_LANGUAGES } from "~dtos/enums/languages/languages";
import { OptionGroup } from "../classes/character-class";
import { TOOLS_2014 } from "~dtos/constants/equipment/tool";
import { ToolCategory } from "~dtos/enums/equipment/tools/tool-category";
import { FEATS_2014 } from "../feats-2014";
import { Choices } from "~dtos/dto/character-dto";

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

export function getToolsChoices(
  section: keyof Choices,
  times: number,
  categories?: ToolCategory[],
): OptionGroup {
  return {
    section,
    type: "tools",
    isInfinite: false,
    options: TOOLS_2014.filter(
      (tool) => !categories || categories.includes(tool.category),
    ).map((tool) => ({
      value: tool.name,
      text: tool.name,
    })),
    upgrades: { level: 0, times },
  };
}

export function getFeatOptions(
  section: keyof Choices,
  level?: number,
): OptionGroup {
  return {
    isInfinite: false,
    section,
    type: "feats",
    options: FEATS_2014.map((feat) => ({
      text: feat.name,
      value: feat.name,
      descriptionEn: feat.descriptionEn,
      descriptionFr: feat.descriptionFr,
    })),
    upgrades: level === undefined ? { times: 1 } : { times: 1, level },
  };
}
