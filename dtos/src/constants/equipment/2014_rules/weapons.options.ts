import { Choices } from "~dtos/dto/character-dto";
import {
  WeaponCategory,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import { OptionGroup } from "~dtos/types/options.type";
import { BASE_WEAPONS_2014 } from "./weapons-2014";

function getWeaponsByTypeAndCategories(filters?: {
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
