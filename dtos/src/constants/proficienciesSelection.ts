import { Tool } from "~dtos/constants/equipment/tool";
import { ArmorType } from "~dtos/enums/armor-type";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { Language } from "~dtos/enums/languages/languages";
import { OptionGroup } from "~dtos/types/options";
import { Skill } from "./skills";

export interface ProficienciesSelection {
  proficiencie: (
    | Tool
    | Skill
    | Language
    | WeaponGroupName
    | WeaponCategory
    | ArmorType
  )[];
  options?: OptionGroup;
}
