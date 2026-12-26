import { THIEVES_TOOLS, TINKER_TOOLS } from "~dtos/constants/equipment/tool";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassName } from "~dtos/enums/class-name";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { Tool } from "~dtos/types/tool.type";

export interface MulticlassProficiencies {
  armor?: ArmorType[];
  weapons?: (WeaponCategory | WeaponGroupName)[];
  tools?: Tool[];
  toolChoices?: number;
  skillChoices?: number;
}

const LIGHT_MEDIUM_AND_SHIELDS = [
  ArmorType.LIGHT,
  ArmorType.MEDIUM,
  ArmorType.SHIELDS,
];
const SIMPLE_AND_MARTIAL = [WeaponCategory.SIMPLE, WeaponCategory.MARTIAL];

export const MULTICLASS_PROFICIENCIES_2014: Record<
  ClassName,
  MulticlassProficiencies
> = {
  [ClassName.ARTIFICER]: {
    armor: LIGHT_MEDIUM_AND_SHIELDS,
    tools: [THIEVES_TOOLS, TINKER_TOOLS],
  },
  [ClassName.BARBARIAN]: {
    armor: [ArmorType.SHIELDS],
    weapons: SIMPLE_AND_MARTIAL,
  },
  [ClassName.BARD]: {
    armor: [ArmorType.LIGHT],
    toolChoices: 1,
    skillChoices: 1,
  },
  [ClassName.CLERIC]: { armor: LIGHT_MEDIUM_AND_SHIELDS },
  [ClassName.DRUID]: { armor: LIGHT_MEDIUM_AND_SHIELDS },
  [ClassName.FIGHTER]: {
    armor: LIGHT_MEDIUM_AND_SHIELDS,
    weapons: SIMPLE_AND_MARTIAL,
  },
  [ClassName.MONK]: {
    weapons: [WeaponCategory.SIMPLE, WeaponGroupName.SHORTSWORD],
  },
  [ClassName.PALADIN]: {
    armor: LIGHT_MEDIUM_AND_SHIELDS,
    weapons: SIMPLE_AND_MARTIAL,
  },
  [ClassName.RANGER]: {
    armor: LIGHT_MEDIUM_AND_SHIELDS,
    weapons: SIMPLE_AND_MARTIAL,
    skillChoices: 1,
  },
  [ClassName.ROGUE]: {
    armor: [ArmorType.LIGHT],
    tools: [THIEVES_TOOLS],
    skillChoices: 1,
  },
  [ClassName.SORCERER]: {},
  [ClassName.WARLOCK]: {
    armor: [ArmorType.LIGHT],
    weapons: [WeaponCategory.SIMPLE],
  },
  [ClassName.WIZARD]: {},
};
