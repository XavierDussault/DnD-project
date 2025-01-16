import {
  WeaponCategory,
  WeaponGroup,
} from "~dtos/enums/weapons/weapon-classification";

export default interface WeaponsText {
  [WeaponCategory.SIMPLE]: string;
  [WeaponCategory.MARTIAL]: string;

  [WeaponGroup.BATTLEAXE]: string;
  [WeaponGroup.BLOWGUN]: string;
  [WeaponGroup.CLUB]: string;
  [WeaponGroup.DAGGER]: string;
  [WeaponGroup.DART]: string;
  [WeaponGroup.FLAIL]: string;
  [WeaponGroup.GLAIVE]: string;
  [WeaponGroup.GREATAXE]: string;
  [WeaponGroup.GREATCLUB]: string;
  [WeaponGroup.GREATSWORD]: string;
  [WeaponGroup.HALBERD]: string;
  [WeaponGroup.HANDAXE]: string;
  [WeaponGroup.JAVELIN]: string;
  [WeaponGroup.LANCE]: string;
  [WeaponGroup.LIGHTHAMMER]: string;
  [WeaponGroup.LONGSWORD]: string;
  [WeaponGroup.MACE]: string;
  [WeaponGroup.MAUL]: string;
  [WeaponGroup.MORNINGSTAR]: string;
  [WeaponGroup.PIKE]: string;
  [WeaponGroup.QUARTERSTAFF]: string;
  [WeaponGroup.SCIMITAR]: string;
  [WeaponGroup.SHORTSWORD]: string;
  [WeaponGroup.SICKLE]: string;
  [WeaponGroup.SPEAR]: string;
  [WeaponGroup.TRIDENT]: string;
  [WeaponGroup.WAR_PICK]: string;
  [WeaponGroup.WARHAMMER]: string;
  [WeaponGroup.WHIP]: string;
  [WeaponGroup.LONGBOW]: string;
  [WeaponGroup.RAPIER]: string;
  [WeaponGroup.SHORTBOW]: string;
  [WeaponGroup.SLING]: string;
  [WeaponGroup.LIGHT_CROSSBOW]: string;
  [WeaponGroup.HAND_CROSSBOW]: string;
  [WeaponGroup.HEAVY_CROSSBOW]: string;
  [WeaponGroup.NET]: string;
}
