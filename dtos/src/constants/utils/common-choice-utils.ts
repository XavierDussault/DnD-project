import { TOOLS_2014 } from "~dtos/constants/equipment/tool";
import { Choices } from "~dtos/dto/character-dto";
import { ToolCategory } from "~dtos/enums/equipment/tools/tool-category";
import {
  WeaponCategory,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import { CHOOSABLE_LANGUAGES } from "~dtos/enums/languages/languages";
import { OptionGroup } from "~dtos/types/options.type";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import { FEATS_2014 } from "../feats-2014";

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

export function getToolsByCategory(categories?: ToolCategory[]) {
  return TOOLS_2014.filter(
    (tool) => !categories || categories.includes(tool.category),
  );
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
    options: getToolsByCategory(categories).map((tool) => ({
      value: tool.name,
      text: tool.name,
    })),
    upgrades: { times },
  };
}

export function getWeaponsByTypeAndCategories(filters?: {
  types?: WeaponType[];
  categories?: WeaponCategory[];
}) {
  return BASE_WEAPONS_2014.filter(
    (weapon) =>
      (!filters?.types || filters.types.includes(weapon.weaponGroup.type)) &&
      (!filters?.categories ||
        filters.categories.includes(weapon.weaponGroup.category)),
  );
}

export function getWeaponsChoices(
  section: keyof Choices,
  times: number,
  filters?: {
    types?: WeaponType[];
    categories?: WeaponCategory[];
  },
): OptionGroup {
  return {
    section,
    type: "weapons",
    isInfinite: false,
    options: getWeaponsByTypeAndCategories(filters).map((weapon) => ({
      value: weapon.name,
      text: weapon.name,
    })),
    upgrades: { times },
  };
}

export function getFeatOptions(
  section: keyof Choices,
  level?: number,
): OptionGroup {
  return {
    section,
    isInfinite: false,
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
