import Equipment from '~dtos/constants/equipment/equipment';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { MoneyType } from '~dtos/enums/money-type';
import { Source } from '~dtos/enums/source';

const descriptionEn = {
  paragraphs: [
    {
      content: [
        'An Arcane Focus is bejeweled or carved to channel arcane magic. A Sorcerer, Warlock, or Wizard can use such an item as a Spellcasting Focus.',
      ],
    },
  ],
};
const descriptionFr = {
  paragraphs: [
    {
      content: [
        'Un objet de Focus acanique est orné de pierres précieuses ou sculpté de manière à canaliser la magie. Un sorcier, un démoniste ou un magicien peut utiliser cet objet comme support pour la magie.',
      ],
    },
  ],
};

const base = {
  equipmentType: EquipmentType.ARCANE_FOCUS,
  rarity: Rarity.COMMON,
  isContainer: false,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  damageResistance: [],
  damageImmunity: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  descriptionEn,
  descriptionFr,
};

export const ARCANE_FOCUS: Equipment[] = [
  {
    ...base,
    name: EquipmentName.CRYSTAL,
    weight: 1,
    cost: { value: 10, currency: MoneyType.GOLD },
  },
  {
    ...base,
    name: EquipmentName.ORB,
    weight: 3,
    cost: { value: 20, currency: MoneyType.GOLD },
  },
  {
    ...base,
    name: EquipmentName.ROD,
    weight: 2,
    cost: { value: 10, currency: MoneyType.GOLD },
  },
];
