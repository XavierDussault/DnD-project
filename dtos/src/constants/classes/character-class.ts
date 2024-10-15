import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassName } from "~dtos/enums/class-name";
import { Tool } from "~dtos/enums/tools/tool";
import {
  WeaponCategory,
  WeaponGroup,
} from "~dtos/enums/weapons/weapon-classification";
import { Skill } from "../skills";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { Source } from "~dtos/enums/source";
import { BARBARIAN_2014 } from "./Barbarian";
import { BARD_2014 } from "./Bard";
import { CLERIC_2014 } from "./Cleric";
import { DRUID_2014 } from "./Druid";
import { FIGHTER_2014 } from "./Fighter";
import { MONK_2014 } from "./Monk";
import { PALADIN_2014 } from "./Paladin";
import { RANGER_2014 } from "./Ranger";
import { ROGUE_2014 } from "./Rogue";
import { SORCERER_2014 } from "./Sorcerer";
import { WARLOCK_2014 } from "./Warlock";
import { WIZARD_2014 } from "./Wizard";

export const MULTICLASS_ABILITY_MINIMUM = 13;

interface Class {
  source: Source;
  edition: 2014 | 2024;
  features: ClassFeature[];
}

export interface ChoiceGroup {
  section: string;
  type: string;
  isInfinite: boolean;
  options: { value: string; text: string }[];
  updgrades: { level: number; times: number };
}

export interface ClassFeature {
  name: ClassFeatureName;
  descriptionFr?: ExplanationSectionText;
  descriptionEn?: ExplanationSectionText;
  levels: number[];
  choices?: ChoiceGroup[];
}

export interface Feature {
  name: ClassFeatureName;
  descriptionFr?: ExplanationSectionText;
  descriptionEn?: ExplanationSectionText;
  level: number;
  choices?: ChoiceGroup[];
}

export interface CharacterClass extends Class {
  type: ClassName;
  descriptionEn: string;
  descriptionFr: string;
  imageUrl: string;
  hitDie: 6 | 8 | 10 | 12;
  primaryAbility: Ability | Ability[] | { or: Ability[] };
  proficiencies: {
    saves: Ability[];
    armor: ArmorType[];
    weapons: (WeaponCategory | WeaponGroup)[];
    tools: Tool[] | { types: Tool[]; maxOptions: number };
    skillsOptions: { types: Skill[]; maxOptions: number };
  };
  // startingEquipement:???
  /* subclasses:SubClass[]*/
  multiclassRequirements: Ability | Ability[] | { or: Ability[] };
  //   Voir pour ajouté le nombre de rages/rage damage + spells slots, etc...
}

export const CLASSES = [
  BARBARIAN_2014,
  BARD_2014,
  CLERIC_2014,
  DRUID_2014,
  FIGHTER_2014,
  MONK_2014,
  PALADIN_2014,
  RANGER_2014,
  ROGUE_2014,
  SORCERER_2014,
  WARLOCK_2014,
  WIZARD_2014,
];
