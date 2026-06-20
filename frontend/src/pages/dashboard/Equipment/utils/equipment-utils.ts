import Equipment, { Armor } from "~dtos/constants/equipment/equipment";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { FeatName } from "~dtos/enums/feat-name";
import { SkillName } from "~dtos/enums/skill-name";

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

export const isAbilityWithEquipmentDisadvantage = (
  character: Character,
  ability: Ability,
  equipment: Equipment | null,
) => {
  const isArmorEquipment = equipment?.equipmentType === EquipmentType.ARMOR;

  const isNotProficientWithArmor =
    isArmorEquipment &&
    !character.proficiencies.armor.includes(
      (equipment as Armor).armorCategory.armorType,
    );

  const isDexterity = ability === Ability.DEXTERITY;
  const isStrenghtOrDexterity = ability === Ability.STRENGTH || isDexterity;

  return isNotProficientWithArmor && isStrenghtOrDexterity;
};

export const hasEquipmentDisadvantage = (
  character: Character,
  skill: Skill,
  equipment: Equipment | null,
) => {
  const givesEquipmentDisadvantage = isAbilityWithEquipmentDisadvantage(
    character,
    skill.modifier,
    equipment,
  );

  const isArmorEquipment = equipment?.equipmentType === EquipmentType.ARMOR;

  const hasMediumArmorMasterFeat = [
    character.choices.classSelection,
    character.choices.species,
  ]
    .flat()
    .find((choice) => choice.value === FeatName.MEDIUM_ARMOR_MASTER);

  const cancelledByMediumArmorMaster =
    isArmorEquipment &&
    (equipment as Armor).armorCategory.armorType === ArmorType.MEDIUM &&
    skill.name === SkillName.STEALTH &&
    hasMediumArmorMasterFeat;

  return givesEquipmentDisadvantage && !cancelledByMediumArmorMaster;
};
