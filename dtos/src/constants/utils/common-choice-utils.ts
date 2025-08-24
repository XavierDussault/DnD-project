import { CHOOSABLE_LANGUAGES } from "~dtos/enums/languages/languages";
import { OptionGroup } from "../classes/character-class";
import { ALL_TOOLS } from "~dtos/enums/tools/tool";
import { ToolCategory } from "~dtos/enums/tools/tool-category";
import { FEATS } from "../feats";

export function getLanguagesChoices(
  section: "classSelection" | "background" | "species",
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
  section: "classSelection" | "background" | "species",
  times: number,
  categories?: ToolCategory[],
): OptionGroup {
  return {
    section,
    type: "tools",
    isInfinite: false,
    options: ALL_TOOLS.filter(
      (tool) => !categories || categories.includes(tool.category),
    ).map((tool) => ({
      value: tool.name,
      text: tool.name,
    })),
    upgrades: { level: 0, times },
  };
}

export function getFeatOptions(
  section: "classSelection" | "background" | "species",
  level?: number,
): OptionGroup {
  return {
    isInfinite: false,
    section,
    type: "feats",
    options: FEATS.map((feat) => ({
      text: feat.name,
      value: feat.name,
      descriptionEn: feat.descriptionEn,
      descriptionFr: feat.descriptionFr,
    })),
    upgrades: level !== undefined ? { times: 1, level } : { times: 1 },
  };
}
