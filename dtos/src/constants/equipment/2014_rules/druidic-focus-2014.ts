import Equipment from '~dtos/constants/equipment/equipment';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { MoneyType } from '~dtos/enums/money-type';
import { Source } from '~dtos/enums/source';

const descriptionEn = (itemName: string) => ({
  paragraphs: [
    {
      content: [
        `A druid can use a ${itemName} as a spellcasting focus, as described in the Spellcasting section.`,
      ],
    },
  ],
});
const descriptionFr = (itemName: string) => ({
  paragraphs: [
    {
      content: [
        `Un druide peut utiliser ${itemName} comme objet de concentration pour ses sorts, comme décrit dans la section « Lancement des sorts ».`,
      ],
    },
  ],
});

const base = {
  image:
    'https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/druidic-focus.jpg',
  canStack: true,
  equipmentType: EquipmentType.DRUIDIC_FOCUS,
  rarity: Rarity.COMMON,
  isContainer: false,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
};

export const DRUIDIC_FOCUSES_2014: Equipment[] = [
  {
    ...base,
    name: EquipmentName.SPRIG_OF_MISTLETOE,
    weight: 0,
    cost: { value: 1, currency: MoneyType.GOLD },
    descriptionEn: descriptionEn('Sprig of Mistletoe (or holly)'),
    descriptionFr: descriptionFr('une ramette de gui (ou de houx)'),
  },
  {
    ...base,
    name: EquipmentName.TOTEM,
    weight: 0,
    cost: { value: 1, currency: MoneyType.GOLD },
    descriptionEn: descriptionEn('totem'),
    descriptionFr: descriptionFr('un totem'),
  },
  {
    ...base,
    name: EquipmentName.WOODEN_STAFF,
    weight: 4,
    cost: { value: 5, currency: MoneyType.GOLD },
    descriptionEn: descriptionEn('Wooden Staff'),
    descriptionFr: descriptionFr('un bâton en bois'),
  },
  {
    ...base,
    name: EquipmentName.YEW_WAND,
    weight: 1,
    cost: { value: 10, currency: MoneyType.GOLD },
    descriptionEn: descriptionEn('Yew wand'),
    descriptionFr: descriptionFr("une baguette d'if"),
  },
];
