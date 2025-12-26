import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { MoneyType } from '~dtos/enums/money-type';
import { Source } from '~dtos/enums/source';
import Equipment from '../../equipment';

const descriptionEn = (itemName: string, isFireArm: boolean) => ({
  paragraphs: [
    {
      content: [
        isFireArm
          ? 'The ammunition of a firearm is destroyed upon use. Renaissance and modern firearms use bullets.'
          : `${itemName} are used with a weapon that has the ammunition property to make a ranged attack. Each time you attack with the weapon, you expend one piece of ammunition. Drawing the ammunition from a quiver, case, or other container is part of the attack (you need a free hand to load a one-handed weapon). At the end of the battle, you can recover half your expended ammunition by taking a minute to search the battlefield.`,
      ],
    },
  ],
});
const descriptionFr = (itemName: string, isFireArm: boolean) => ({
  paragraphs: [
    {
      content: [
        isFireArm
          ? "Les munitions d'une arme à feu sont détruites lors de leur utilisation. Les armes à feu de la Renaissance et de l'époque moderne utilisent des balles."
          : `Les ${itemName} sont utilisées avec une arme à munition pour effectuer des attaques à distance. À chaque attaque, vous consommez une fléchette. Prélever la fléchette de son étui ou de son contenant fait partie de l'attaque (vous devez avoir une main libre pour charger une arme à une main). À la fin du combat, vous pouvez récupérer la moitié de vos fléchettes utilisées en prenant une minute pour fouiller le champ de bataille.`,
      ],
    },
  ],
});

const base = (
  equipmentNameEn: string,
  equipmentNameFr: string,
  isFireArm = false,
) => ({
  equipmentType: EquipmentType.AMMUNITION,
  rarity: Rarity.COMMON,
  isContainer: false,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  damageResistance: [],
  damageImmunity: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  descriptionEn: descriptionEn(equipmentNameEn, isFireArm),
  descriptionFr: descriptionFr(equipmentNameFr, isFireArm),
});

export const AMMUNITIONS: Equipment[] = [
  {
    ...base('Arrows', 'flèches'),
    name: EquipmentName.ARROWS,
    weight: 1,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base('Blowgun needles', 'aiguilles de sarbacane'),
    name: EquipmentName.BLOWGUN_NEEDLES,
    weight: 1,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base(null, null, true),
    name: EquipmentName.BULLETS_MODERN,
    weight: 1,
  },
  {
    ...base(null, null, true),
    name: EquipmentName.BULLETS_RENAISSANCE,
    weight: 2,
    cost: { value: 3, currency: MoneyType.GOLD },
  },
  {
    ...base('Crossbow Bolts', "carreaux d'arbalète"),
    name: EquipmentName.CROSBOW_BOLTS,
    weight: 1.5,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base('Sling Bullets', 'balle de fonde'),
    name: EquipmentName.SLING_BULLETS,
    weight: 1.5,
    cost: { value: 4, currency: MoneyType.COPPER },
  },
];
