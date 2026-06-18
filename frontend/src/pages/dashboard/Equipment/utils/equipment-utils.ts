import Equipment, { Armor } from "~dtos/constants/equipment/equipment";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";

export const getRarityClassName = (rarity: Rarity): string => {
  if (rarity === Rarity.LEGENDARY) {
    return "text-[#fea227]";
  }
  if (rarity === Rarity.VERY_RARE) {
    return "text-[#9810e0]";
  }
  if (rarity === Rarity.RARE) {
    return "text-[#4990e2]";
  }
  if (rarity === Rarity.UNCOMMON) {
    return "text-[#1fc219]";
  }

  return "text-[#75838b]";
};

export const hasEquipmentDisadvantage = (character: Character, skill: Skill, equipment: Equipment | null) => {
    let equipmentDisadvantage = false;
    if (equipment?.equipmentType === EquipmentType.ARMOR) {
      equipmentDisadvantage =
        !character.proficiencies.armor.includes(
          (equipment as Armor).armorCategory.armorType,
        ) &&
        (skill.modifier === Ability.DEXTERITY ||
          skill.modifier === Ability.STRENGTH);
    }
    return equipmentDisadvantage;
  }
