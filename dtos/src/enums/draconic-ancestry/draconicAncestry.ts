import { Ability } from "../ability";
import { DamageType } from "../damage-type";
import { ShapeName } from "../shape-name";
import { DragonColor } from "./dragon-color";

interface DragonAncestry {
  color: DragonColor;
  colorFr: string;
  damageType: DamageType;
  damageTypeFr: string;
  breathWeapon: {
    distance: number;
    type: ShapeName;
    shapeNameFr: string;
    save: Ability.CONSTITUTION | Ability.DEXTERITY;
    saveFr: string;
  };
}

export const DRACONIC_ANCESTRIES: DragonAncestry[] = [
  {
    color: DragonColor.BLACK,
    colorFr: "Noir",
    damageType: DamageType.ACID,
    damageTypeFr: "d'acide",
    breathWeapon: {
      distance: 30,
      type: ShapeName.LINE,
      shapeNameFr: "Ligne",
      save: Ability.DEXTERITY,
      saveFr: "Dextérité",
    },
  },
  {
    color: DragonColor.BLUE,
    colorFr: "Bleu",
    damageType: DamageType.LIGHTNING,
    damageTypeFr: "de foudre",
    breathWeapon: {
      distance: 30,
      type: ShapeName.LINE,
      shapeNameFr: "Ligne",
      save: Ability.DEXTERITY,
      saveFr: "Dextérité",
    },
  },
  {
    color: DragonColor.BRASS,
    colorFr: "Or",
    damageType: DamageType.FIRE,
    damageTypeFr: "de feu",
    breathWeapon: {
      distance: 30,
      type: ShapeName.LINE,
      shapeNameFr: "Ligne",
      save: Ability.DEXTERITY,
      saveFr: "Dextérité",
    },
  },
  {
    color: DragonColor.BRONZE,
    colorFr: "Bronze",
    damageType: DamageType.LIGHTNING,
    damageTypeFr: "de foudre",
    breathWeapon: {
      distance: 30,
      type: ShapeName.LINE,
      shapeNameFr: "Ligne",
      save: Ability.DEXTERITY,
      saveFr: "Dextérité",
    },
  },
  {
    color: DragonColor.COPPER,
    colorFr: "Cuivre",
    damageType: DamageType.ACID,
    damageTypeFr: "d'acide",
    breathWeapon: {
      distance: 30,
      type: ShapeName.LINE,
      shapeNameFr: "Ligne",
      save: Ability.DEXTERITY,
      saveFr: "Dextérité",
    },
  },
  {
    color: DragonColor.GOLD,
    colorFr: "Or",
    damageType: DamageType.FIRE,
    damageTypeFr: "de feu",
    breathWeapon: {
      distance: 15,
      type: ShapeName.CONE,
      shapeNameFr: "Cône",
      save: Ability.DEXTERITY,
      saveFr: "Dextérité",
    },
  },
  {
    color: DragonColor.GREEN,
    colorFr: "Vert",
    damageType: DamageType.POISON,
    damageTypeFr: "de poison",
    breathWeapon: {
      distance: 15,
      type: ShapeName.CONE,
      shapeNameFr: "Cône",
      save: Ability.CONSTITUTION,
      saveFr: "Constitution",
    },
  },
  {
    color: DragonColor.RED,
    colorFr: "Rouge",
    damageType: DamageType.FIRE,
    damageTypeFr: "de feu",
    breathWeapon: {
      distance: 15,
      type: ShapeName.CONE,
      shapeNameFr: "Cône",
      save: Ability.DEXTERITY,
      saveFr: "Dextérité",
    },
  },
  {
    color: DragonColor.SILVER,
    colorFr: "Argent",
    damageType: DamageType.COLD,
    damageTypeFr: "de froid",
    breathWeapon: {
      distance: 15,
      type: ShapeName.CONE,
      shapeNameFr: "Cône",
      save: Ability.CONSTITUTION,
      saveFr: "Constitution",
    },
  },
  {
    color: DragonColor.WHITE,
    colorFr: "Blanc",
    damageType: DamageType.COLD,
    damageTypeFr: "de froid",
    breathWeapon: {
      distance: 15,
      type: ShapeName.CONE,
      shapeNameFr: "Cône",
      save: Ability.CONSTITUTION,
      saveFr: "Constitution",
    },
  },
];
