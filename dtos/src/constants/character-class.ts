import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassName } from "~dtos/enums/class-name";
import { Tool } from "~dtos/enums/tool";
import { WeaponCategory } from "~dtos/enums/weapon-classification";
import {
  ANIMAL_HANDLING,
  ATHLETICS,
  INTIMIDATION,
  NATURE,
  PERCEPTION,
  Skill,
  SURVIVAL,
} from "./skills";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { Source } from "~dtos/enums/source";

export const MULTICLASS_ABILITY_MINIMUM = 13;

interface Class {
  source: Source;
  edition: 2014 | 2024;
  features: ClassFeature[];
}

interface ClassFeature {
  name: ClassFeatureName;
  descriptionFr?: ExplanationSectionText;
  descriptionEn?: ExplanationSectionText;
  levels: number[];
}

export interface Feature {
  name: ClassFeatureName;
  descriptionFr: ExplanationSectionText;
  descriptionEn: ExplanationSectionText;
  levels: number;
}

export interface CharacterClass extends Class {
  type: ClassName;
  description: string; //string || HTML
  hitDie: 6 | 8 | 10 | 12;
  primaryAbility: Ability;
  proficiencies: {
    saves: Ability[];
    armor: ArmorType[];
    weapons: WeaponCategory[];
    tools: Tool[];
    skillsOptions: { types: Skill[]; maxOptions: number };
  };
  // startingEquipement:???
  /* subclasses:SubClass[]*/
  multiclassRequirements: Ability[];
  //   Voir pour ajouté le nombre de rages/rage damage + spells slots, etc...
}
