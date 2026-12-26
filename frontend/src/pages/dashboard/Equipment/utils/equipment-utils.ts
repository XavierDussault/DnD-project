import Equipment, { Armor } from "~dtos/constants/equipment/equipment";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { FeatName } from "~dtos/enums/feat-name";
import { SkillName } from "~dtos/enums/skill-name";
import { characterHasFeat } from "~dtos/utils/featUtils";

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
  characterSheet: CharacterSheet,
  ability: Ability,
  equipment: Equipment | null,
) => {
  const isArmorEquipment = equipment?.equipmentType === EquipmentType.ARMOR;
  const armor = equipment as Armor;

  const isProficientViaCharacter =
    isArmorEquipment &&
    character.proficiencies.armor.includes(armor.armorCategory.armorType);

  const isProficientViaSheet =
    isArmorEquipment &&
    characterSheet.proficiencies.armor.some(
      (proficiency) => proficiency.name === armor.armorCategory.name,
    );

  const isNotProficientWithArmor =
    isArmorEquipment && !isProficientViaCharacter && !isProficientViaSheet;

  const isDexterity = ability === Ability.DEXTERITY;
  const isStrenghtOrDexterity = ability === Ability.STRENGTH || isDexterity;

  return isNotProficientWithArmor && isStrenghtOrDexterity;
};

export const hasEquipmentDisadvantage = (
  character: Character,
  characterSheet: CharacterSheet,
  skill: Skill,
  equipment: Equipment | null,
) =>
  isAbilityWithEquipmentDisadvantage(
    character,
    characterSheet,
    skill.modifier,
    equipment,
  );

export const isMediumArmor = (equipment: Equipment | null) =>
  equipment?.equipmentType === EquipmentType.ARMOR &&
  (equipment as Armor).armorCategory.armorType === ArmorType.MEDIUM;

export const hasEquipmentSkillDisadvantage = (
  character: Character,
  skill: Skill,
  equipment: Equipment | null,
) => {
  const givesDisadvantage =
    equipment?.skillDisadvantage?.some(({ name }) => name === skill.name) ??
    false;
  const isCancelledByMediumArmorMaster =
    skill.name === SkillName.STEALTH &&
    isMediumArmor(equipment) &&
    characterHasFeat(character, FeatName.MEDIUM_ARMOR_MASTER);

  return givesDisadvantage && !isCancelledByMediumArmorMaster;
};
