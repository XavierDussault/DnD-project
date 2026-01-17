import Equipment from '~dtos/constants/equipment/equipment';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { MoneyType } from '~dtos/enums/money-type';
import { Source } from '~dtos/enums/source';
import { BONUS_BUFFS } from './buffs';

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

const BASE_AMMUNITIONS: Equipment[] = [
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

const MAGIC_AMMUNITIONS: Equipment[] = [
  ...BONUS_BUFFS.flatMap((buff) =>
    BASE_AMMUNITIONS.map((ammunition) => {
      const attackBonus =
        typeof buff.attackBonus === 'function'
          ? buff.attackBonus(ammunition)
          : buff.attackBonus;
      const damageBonus =
        typeof buff.damageBonus === 'function'
          ? buff.damageBonus(ammunition)
          : buff.damageBonus;
      const rarity =
        typeof buff.rarity === 'function'
          ? buff.rarity(ammunition)
          : buff.rarity;

      return {
        ...ammunition,
        isMagical: true,
        attackBonus,
        damageBonus,
        rarity,
      };
    }),
  ),
  {
    ...base(null, null),
    name: EquipmentName.ARROW_OF_SLAYING,
    rarity: Rarity.VERY_RARE,
    isMagical: true,
    requireAttunement: { needsAttunement: false },
    weight: 1,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            'An arrow of slaying is a magic weapon meant to slay a particular kind of creature. Some are more focused than others; for example, there are both arrows of dragon slaying and arrows of blue dragon slaying. If a creature belonging to the type, race, or group associated with an arrow of slaying takes damage from the arrow, the creature must make a DC 17 Constitution saving throw, taking an extra 6d10 piercing damage on a failed save, or half as much extra damage on a successful one.',
            'Once an arrow of slaying deals its extra damage to a creature, it becomes a nonmagical arrow.',
            'Other types of magic ammunition of this kind exist, such as bolts of slaying meant for a crossbow, though arrows are most common.',
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Une flèche mortelle est une arme magique conçue pour tuer un type de créature particulier. Certaines sont plus spécialisées que d'autres ; par exemple, il existe des flèches tueuses de dragons et des flèches tueuses de dragons bleus. Si une créature appartenant au type, à la race ou au groupe associé à une flèche mortelle subit des dégâts de cette flèche, elle doit réussir un jet de sauvegarde de Constitution DC 17. En cas d'échec, elle subit 6d10 dégâts perforants supplémentaires, et la moitié en cas de réussite.",
            "Une fois qu'une flèche mortelle a infligé ses dégâts supplémentaires à une créature, elle devient une flèche non magique.",
            "Il existe d'autres types de munitions magiques de ce genre, comme les carreaux mortels destinés à une arbalète, bien que les flèches soient les plus courantes.",
          ],
        },
      ],
    },
  },
];

export const AMMUNITIONS = [BASE_AMMUNITIONS, MAGIC_AMMUNITIONS].flat();
