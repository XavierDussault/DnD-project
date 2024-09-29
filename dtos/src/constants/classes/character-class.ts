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

export const MULTICLASS_ABILITY_MINIMUM = 13;

interface Class {
  source: Source;
  edition: 2014 | 2024;
  features: ClassFeature[];
}

export interface ClassFeature {
  name: ClassFeatureName;
  descriptionFr?: ExplanationSectionText;
  descriptionEn?: ExplanationSectionText;
  levels: number[];
}

export interface Feature {
  name: ClassFeatureName;
  descriptionFr?: ExplanationSectionText;
  descriptionEn?: ExplanationSectionText;
  level: number;
}

export interface CharacterClass extends Class {
  type: ClassName;
  descriptionEn: string; //string || HTML
  descriptionFr: string; //string || HTML
  imageUrl: string;
  hitDie: 6 | 8 | 10 | 12;
  primaryAbility: Ability;
  proficiencies: {
    saves: Ability[];
    armor: ArmorType[];
    weapons: (WeaponCategory | WeaponGroup)[];
    tools: Tool[] | { types: Tool[]; maxOptions: number };
    skillsOptions: { types: Skill[]; maxOptions: number };
  };
  // startingEquipement:???
  /* subclasses:SubClass[]*/
  multiclassRequirements: Ability[];
  //   Voir pour ajouté le nombre de rages/rage damage + spells slots, etc...
}

export const CLASSES = [BARBARIAN_2014, BARD_2014, CLERIC_2014];
