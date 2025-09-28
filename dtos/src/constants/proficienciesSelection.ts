import { Tool } from "~dtos/constants/equipment/tool";
import { Skill } from "./skills";
import { Language } from "~dtos/enums/languages/languages";
import { OptionGroup } from "./classes/character-class";
import {
  WeaponCategory,
  WeaponGroup,
} from "~dtos/enums/equipment/weapon-classification";
import { ArmorType } from "~dtos/enums/armor-type";

export interface ProficienciesSelection {
  proficiencie: (
    | Tool
    | Skill
    | Language
    | WeaponGroup
    | WeaponCategory
    | ArmorType
  )[];
  options?: OptionGroup;
}
