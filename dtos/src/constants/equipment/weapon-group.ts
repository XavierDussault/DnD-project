import { Damage } from "~dtos/dto/damage";
import Money from "~dtos/dto/money";
import DescriptionText from "~dtos/utils/DescriptionText";
import { DamageType } from "../../enums/damage-type";
import {
  WeaponCategory,
  WeaponGroupName,
  WeaponProperty,
  WeaponType,
} from "../../enums/equipment/weapon-classification";
import { MoneyType } from "../../enums/money-type";

export interface WeaponGroup extends DescriptionText {
  group: WeaponGroupName;
  type: WeaponType;
  category: WeaponCategory;
  cost: Money;
  damage: Damage;
  weight: number;
  properties: WeaponProperty[];
  reach?: number;
  range?: { min: number; max: number };
}

const descriptionEn = (name: string) =>
  `Proficiency with a ${name} allows you to add your proficiency bonus to the attack roll for any attack you make with it.`;

const descriptionFr = (name: string) =>
  `La maîtrise d'${name}  vous permet d'ajouter votre bonus de maîtrise au jet d'attaque pour toute attaque que vous effectuez avec celui-ci.`;

export const WEAPON_GROUPS: WeaponGroup[] = [
  {
    group: WeaponGroupName.BATTLEAXE,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 10, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.SLASHING },
    weight: 4,
    properties: [WeaponProperty.VERSATILE],
    reach: 5,
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.BATTLEAXE)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une hache d'armes")] }],
    },
  },
  {
    group: WeaponGroupName.BLOWGUN,
    type: WeaponType.RANGED,
    category: WeaponCategory.MARTIAL,
    cost: { value: 10, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 1 }, type: DamageType.PIERCING },
    weight: 3,
    range: { min: 25, max: 100 },
    properties: [WeaponProperty.AMMUNITION, WeaponProperty.LOADING],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.BLOWGUN)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une sarbacane")] }],
    },
  },
  {
    group: WeaponGroupName.CLUB,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 1, currency: MoneyType.SILVER },
    damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.BLUDGEONING },
    weight: 2,
    properties: [WeaponProperty.LIGHT],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.CLUB)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("un gourdin")] }] },
  },
  {
    group: WeaponGroupName.DAGGER,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 2, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.PIERCING },
    weight: 1,
    properties: [
      WeaponProperty.FINESSE,
      WeaponProperty.LIGHT,
      WeaponProperty.THROWN,
    ],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.DAGGER)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("une dague")] }] },
  },
  {
    group: WeaponGroupName.DART,
    type: WeaponType.RANGED,
    category: WeaponCategory.SIMPLE,
    cost: { value: 5, currency: MoneyType.COPPER },
    damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.PIERCING },
    weight: 0.25,
    properties: [WeaponProperty.FINESSE, WeaponProperty.THROWN],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.DART)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une fléchette")] }],
    },
  },
  {
    group: WeaponGroupName.FLAIL,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 10, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.BLUDGEONING },
    weight: 2,
    properties: [],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.FLAIL)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("un fléau")] }] },
  },
  {
    group: WeaponGroupName.GLAIVE,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 20, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 10 }, type: DamageType.SLASHING },
    weight: 6,
    properties: [
      WeaponProperty.HEAVY,
      WeaponProperty.REACH,
      WeaponProperty.TWO_HANDED,
    ],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.GLAIVE)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("un glaive")] }] },
  },
  {
    group: WeaponGroupName.GREATAXE,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 30, currency: MoneyType.GOLD },
    damage: {
      value: { amount: 1, dieValue: 12 },
      type: DamageType.SLASHING,
    },
    weight: 7,
    properties: [WeaponProperty.HEAVY, WeaponProperty.TWO_HANDED],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.GREATAXE)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une hache à deux mains")] }],
    },
  },
  {
    group: WeaponGroupName.GREATCLUB,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 2, currency: MoneyType.SILVER },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.BLUDGEONING },
    weight: 10,
    properties: [WeaponProperty.TWO_HANDED],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.GREATCLUB)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("une massue")] }] },
  },
  {
    group: WeaponGroupName.GREATSWORD,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 50, currency: MoneyType.GOLD },
    damage: { value: { amount: 2, dieValue: 6 }, type: DamageType.SLASHING },
    weight: 6,
    properties: [WeaponProperty.HEAVY, WeaponProperty.TWO_HANDED],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.GREATSWORD)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une épée à deux mains")] }],
    },
  },
  {
    group: WeaponGroupName.HALBERD,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 20, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 10 }, type: DamageType.SLASHING },
    weight: 6,
    properties: [
      WeaponProperty.HEAVY,
      WeaponProperty.REACH,
      WeaponProperty.TWO_HANDED,
    ],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.HALBERD)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une hallebarde")] }],
    },
  },
  {
    group: WeaponGroupName.HANDAXE,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 5, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.SLASHING },
    weight: 2,
    properties: [WeaponProperty.LIGHT, WeaponProperty.THROWN],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.HANDAXE)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une hachette")] }],
    },
  },
  {
    group: WeaponGroupName.JAVELIN,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 5, currency: MoneyType.SILVER },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
    weight: 2,
    properties: [WeaponProperty.THROWN],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.JAVELIN)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("un javelot")] }] },
  },
  {
    group: WeaponGroupName.LANCE,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 10, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 12 }, type: DamageType.PIERCING },
    weight: 6,
    properties: [WeaponProperty.REACH, WeaponProperty.SPECIAL],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.LANCE)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une lance d'arçon")] }],
    },
  },
  {
    group: WeaponGroupName.LIGHT_HAMMER,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 2, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.BLUDGEONING },
    weight: 2,
    properties: [WeaponProperty.LIGHT, WeaponProperty.THROWN],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.LIGHT_HAMMER)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("un marteau léger")] }],
    },
  },
  {
    group: WeaponGroupName.LONGSWORD,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 15, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.SLASHING },
    weight: 3,
    properties: [WeaponProperty.VERSATILE],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.LONGSWORD)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une épée longue")] }],
    },
  },
  {
    group: WeaponGroupName.MACE,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 5, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.BLUDGEONING },
    weight: 4,
    properties: [],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.MACE)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("une masse")] }] },
  },
  {
    group: WeaponGroupName.MAUL,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 10, currency: MoneyType.GOLD },
    damage: { value: { amount: 2, dieValue: 6 }, type: DamageType.BLUDGEONING },
    weight: 10,
    properties: [WeaponProperty.HEAVY, WeaponProperty.TWO_HANDED],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.MAUL)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("un maillet")] }] },
  },
  {
    group: WeaponGroupName.MORNINGSTAR,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 15, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
    weight: 4,
    properties: [],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.MORNINGSTAR)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une morgerstern")] }],
    },
  },
  {
    group: WeaponGroupName.PIKE,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 5, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 10 }, type: DamageType.PIERCING },
    weight: 18,
    properties: [
      WeaponProperty.HEAVY,
      WeaponProperty.REACH,
      WeaponProperty.TWO_HANDED,
    ],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.PIKE)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("une pique")] }] },
  },
  {
    group: WeaponGroupName.QUARTERSTAFF,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 2, currency: MoneyType.SILVER },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.BLUDGEONING },
    weight: 4,
    properties: [WeaponProperty.VERSATILE],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.QUARTERSTAFF)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("un bâton")] }] },
  },
  {
    group: WeaponGroupName.SCIMITAR,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 25, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.SLASHING },
    weight: 3,
    properties: [WeaponProperty.FINESSE, WeaponProperty.LIGHT],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.SCIMITAR)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("un cimeterre")] }],
    },
  },
  {
    group: WeaponGroupName.SHORTSWORD,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 10, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
    weight: 2,
    properties: [WeaponProperty.FINESSE, WeaponProperty.LIGHT],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.SHORTSWORD)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une épée courte")] }],
    },
  },
  {
    group: WeaponGroupName.SICKLE,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 1, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.SLASHING },
    weight: 2,
    properties: [WeaponProperty.LIGHT],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.SICKLE)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("une serpe")] }] },
  },
  {
    group: WeaponGroupName.SPEAR,
    type: WeaponType.MELEE,
    category: WeaponCategory.SIMPLE,
    cost: { value: 1, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
    weight: 3,
    properties: [WeaponProperty.THROWN, WeaponProperty.VERSATILE],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.SPEAR)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("une lance")] }] },
  },
  {
    group: WeaponGroupName.TRIDENT,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 5, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
    weight: 4,
    properties: [WeaponProperty.VERSATILE, WeaponProperty.THROWN],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.TRIDENT)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("un trident")] }] },
  },
  {
    group: WeaponGroupName.WAR_PICK,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 5, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
    weight: 2,
    properties: [],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.WAR_PICK)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("un pic de guerre")] }],
    },
  },
  {
    group: WeaponGroupName.WARHAMMER,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 15, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.BLUDGEONING },
    weight: 2,
    properties: [WeaponProperty.VERSATILE],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.WARHAMMER)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("un marteau de guerre")] }],
    },
  },
  {
    group: WeaponGroupName.WHIP,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 2, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.SLASHING },
    weight: 3,
    properties: [WeaponProperty.FINESSE, WeaponProperty.REACH],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.WHIP)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("un fouet")] }] },
  },
  {
    group: WeaponGroupName.LONGBOW,
    type: WeaponType.RANGED,
    category: WeaponCategory.MARTIAL,
    cost: { value: 50, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
    weight: 2,
    properties: [WeaponProperty.AMMUNITION, WeaponProperty.RANGE],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.LONGBOW)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("un arc long")] }],
    },
  },
  {
    group: WeaponGroupName.RAPIER,
    type: WeaponType.MELEE,
    category: WeaponCategory.MARTIAL,
    cost: { value: 25, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
    weight: 2,
    properties: [WeaponProperty.FINESSE],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.RAPIER)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("un rapière")] }] },
  },
  {
    group: WeaponGroupName.SHORTBOW,
    type: WeaponType.RANGED,
    category: WeaponCategory.SIMPLE,
    cost: { value: 25, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
    weight: 2,
    properties: [
      WeaponProperty.AMMUNITION,
      WeaponProperty.RANGE,
      WeaponProperty.TWO_HANDED,
    ],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.SHORTBOW)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("un arc court")] }],
    },
  },
  {
    group: WeaponGroupName.SLING,
    type: WeaponType.RANGED,
    category: WeaponCategory.SIMPLE,
    cost: { value: 1, currency: MoneyType.SILVER },
    damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.BLUDGEONING },
    weight: 0,
    properties: [WeaponProperty.AMMUNITION],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.SLING)] }],
    },
    descriptionFr: { paragraphs: [{ content: [descriptionFr("une fronde")] }] },
  },
  {
    group: WeaponGroupName.LIGHT_CROSSBOW,
    type: WeaponType.RANGED,
    category: WeaponCategory.SIMPLE,
    cost: { value: 25, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 8 }, type: DamageType.PIERCING },
    weight: 5,
    properties: [
      WeaponProperty.AMMUNITION,
      WeaponProperty.LOADING,
      WeaponProperty.TWO_HANDED,
    ],
    descriptionEn: {
      paragraphs: [
        { content: [descriptionEn(WeaponGroupName.LIGHT_CROSSBOW)] },
      ],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une arbalète légère")] }],
    },
  },
  {
    group: WeaponGroupName.HAND_CROSSBOW,
    type: WeaponType.RANGED,
    category: WeaponCategory.MARTIAL,
    cost: { value: 75, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.PIERCING },
    weight: 3,
    properties: [
      WeaponProperty.AMMUNITION,
      WeaponProperty.LOADING,
      WeaponProperty.LIGHT,
    ],
    descriptionEn: {
      paragraphs: [{ content: [descriptionEn(WeaponGroupName.HAND_CROSSBOW)] }],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une arbalète de poing")] }],
    },
  },
  {
    group: WeaponGroupName.HEAVY_CROSSBOW,
    type: WeaponType.RANGED,
    category: WeaponCategory.MARTIAL,
    cost: { value: 50, currency: MoneyType.GOLD },
    damage: { value: { amount: 1, dieValue: 10 }, type: DamageType.PIERCING },
    weight: 18,
    properties: [
      WeaponProperty.AMMUNITION,
      WeaponProperty.LOADING,
      WeaponProperty.TWO_HANDED,
      WeaponProperty.HEAVY,
    ],
    descriptionEn: {
      paragraphs: [
        { content: [descriptionEn(WeaponGroupName.HEAVY_CROSSBOW)] },
      ],
    },
    descriptionFr: {
      paragraphs: [{ content: [descriptionFr("une arbalète lourde")] }],
    },
  },
  {
    group: WeaponGroupName.NET,
    type: WeaponType.RANGED,
    category: WeaponCategory.MARTIAL,
    cost: { value: 1, currency: MoneyType.GOLD },
    damage: { value: { amount: 0, dieValue: 0 }, type: DamageType.NONE },
    weight: 3,
    properties: [WeaponProperty.SPECIAL, WeaponProperty.THROWN],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            descriptionEn(WeaponGroupName.NET),
            "A Large or smaller creature hit by a net is restrained until it is freed. A net has no effect on creatures that are formless, or creatures that are Huge or larger. A creature can use its action to make a DC 10 Strength check, freeing itself or another creature within its reach on a success. Dealing 5 slashing damage to the net (AC 10) also frees the creature without harming it, ending the effect and destroying the net.",
            "When you use an action, bonus action, or reaction to attack with a net, you can make only one attack regardless of the number of attacks you can normally make.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            descriptionFr("un filet"),
            "Une créature de grande taille ou plus petite touchée par un filet est entravée jusqu'à ce qu'elle soit libérée. Un filet n'a aucun effet sur les créatures informe, ou les créatures qui sont énormes ou plus grandes. Une créature peut utiliser son action pour effectuer un test de Force DC 10, se libérant elle-même ou une autre créature à portée en cas de succès. Infliger 5 points de dégâts tranchants au filet (CA 10) libère également la créature sans lui faire de mal, mettant fin à l'effet et détruisant le filet.",
            "Lorsque vous utilisez une action, une action bonus ou une réaction pour attaquer avec un filet, vous ne pouvez effectuer qu'une seule attaque, quel que soit le nombre d'attaques que vous pouvez normalement faire.",
          ],
        },
      ],
    },
  },
];
