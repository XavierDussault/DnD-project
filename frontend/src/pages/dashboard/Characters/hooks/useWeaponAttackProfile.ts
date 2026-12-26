import { useMemo } from "react";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { Damage } from "~dtos/dto/damage";
import { Ability } from "~dtos/enums/ability";
import {
  WeaponProperty,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import { getVersatileDamage } from "../utils/attackFormatUtils";
import {
  canUseMartialArts,
  getMartialArtsDamage,
} from "../utils/monkWeaponUtils";
import useCharacterAbilityScore from "./useCharacterAbilityScore";
import useCharacterEquippedItems from "./useCharacterEquippedItems";

interface WeaponAttackProfile {
  abilityModifier: number;
  damage: Damage;
  versatileDamage?: Damage;
}

export default function useWeaponAttackProfile(
  character: Character,
  weapon: Weapon,
): WeaponAttackProfile {
  const { equippedItems } = useCharacterEquippedItems(character);
  const { modifier: strengthModifier } = useCharacterAbilityScore(
    character,
    Ability.STRENGTH,
  );
  const { modifier: dexterityModifier } = useCharacterAbilityScore(
    character,
    Ability.DEXTERITY,
  );

  return useMemo(() => {
    const { properties, weaponGroup } = weapon;
    const usesMartialArts = canUseMartialArts(character, weapon, equippedItems);
    const resolveDamage = (damage: Damage) =>
      usesMartialArts ? getMartialArtsDamage(character, damage) : damage;
    const versatileDamage = properties.includes(WeaponProperty.VERSATILE)
      ? getVersatileDamage(weaponGroup.damage)
      : undefined;

    const defaultModifier =
      weaponGroup.type === WeaponType.MELEE
        ? strengthModifier
        : dexterityModifier;
    const canChooseAbility =
      usesMartialArts || properties.includes(WeaponProperty.FINESSE);

    return {
      abilityModifier: canChooseAbility
        ? Math.max(strengthModifier, dexterityModifier)
        : defaultModifier,
      damage: resolveDamage(weaponGroup.damage),
      versatileDamage: versatileDamage && resolveDamage(versatileDamage),
    };
  }, [character, weapon, equippedItems, strengthModifier, dexterityModifier]);
}
