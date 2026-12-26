import { useMemo } from "react";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import {
  WeaponProperty,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import useCharacterAbilityScore from "./useCharacterAbilityScore";

export default function useWeaponAttackModifier(
  character: Character,
  weapon: Weapon,
) {
  const { modifier: strengthModifier } = useCharacterAbilityScore(
    character,
    Ability.STRENGTH,
  );
  const { modifier: dexterityModifier } = useCharacterAbilityScore(
    character,
    Ability.DEXTERITY,
  );

  const abilityModifier = useMemo(() => {
    if (weapon.properties.includes(WeaponProperty.FINESSE)) {
      return Math.max(strengthModifier, dexterityModifier);
    }
    return weapon.weaponGroup.type === WeaponType.MELEE
      ? strengthModifier
      : dexterityModifier;
  }, [
    weapon.properties,
    weapon.weaponGroup.type,
    strengthModifier,
    dexterityModifier,
  ]);
  return abilityModifier;
}
