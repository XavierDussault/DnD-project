import { AreaShape, CONE, LINE } from "~dtos/constants/spells/area-shape";
import { DamageType } from "../damage-type";
import { DragonColor } from "./dragon-color";
import { Ability } from "../ability";

interface DragonAncestry {
  color: DragonColor;
  damageType: DamageType;
  breathWeapon: {
    distance: number;
    type: AreaShape;
    save: Ability.CONSTITUTION | Ability.DEXTERITY;
  };
}

export const DRACONIC_ANCESTRIES: DragonAncestry[] = [
  {
    color: DragonColor.BLACK,
    damageType: DamageType.ACID,
    breathWeapon: { distance: 30, type: LINE, save: Ability.DEXTERITY },
  },
  {
    color: DragonColor.BLUE,
    damageType: DamageType.LIGHTNING,
    breathWeapon: { distance: 30, type: LINE, save: Ability.DEXTERITY },
  },
  {
    color: DragonColor.BRASS,
    damageType: DamageType.FIRE,
    breathWeapon: { distance: 30, type: LINE, save: Ability.DEXTERITY },
  },
  {
    color: DragonColor.BRONZE,
    damageType: DamageType.LIGHTNING,
    breathWeapon: { distance: 30, type: LINE, save: Ability.DEXTERITY },
  },
  {
    color: DragonColor.COPPER,
    damageType: DamageType.ACID,
    breathWeapon: { distance: 30, type: LINE, save: Ability.DEXTERITY },
  },
  {
    color: DragonColor.GOLD,
    damageType: DamageType.FIRE,
    breathWeapon: { distance: 15, type: CONE, save: Ability.DEXTERITY },
  },
  {
    color: DragonColor.GREEN,
    damageType: DamageType.POISON,
    breathWeapon: { distance: 15, type: CONE, save: Ability.CONSTITUTION },
  },
  {
    color: DragonColor.RED,
    damageType: DamageType.FIRE,
    breathWeapon: { distance: 15, type: CONE, save: Ability.DEXTERITY },
  },
  {
    color: DragonColor.SILVER,
    damageType: DamageType.COLD,
    breathWeapon: { distance: 15, type: CONE, save: Ability.CONSTITUTION },
  },
  {
    color: DragonColor.WHITE,
    damageType: DamageType.COLD,
    breathWeapon: { distance: 15, type: CONE, save: Ability.CONSTITUTION },
  },
];
