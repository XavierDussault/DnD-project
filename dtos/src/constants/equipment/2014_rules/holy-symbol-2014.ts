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
        'A holy symbol is a representation of a god or pantheon. A cleric or paladin can use a holy symbol as a spellcasting focus, as described in the Spellcasting section. To use the symbol in this way, the caster must hold it in hand, wear it visibly, or bear it on a shield.',
      ],
    },
  ],
};
const descriptionFr = {
  paragraphs: [
    {
      content: [
        "Un symbole sacré représente un dieu ou un panthéon. Un clerc ou un paladin peut utiliser un symbole sacré comme objet de concentration pour la magie, comme décrit dans la section « Lancement de sorts ». Pour ce faire, le magicien doit le tenir en main, le porter visiblement ou l'afficher sur son bouclier.",
      ],
    },
  ],
};

const base = {
  image:"https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/holy-symbol.jpg",
  canStack: true,
  equipmentType: EquipmentType.HOLY_SYMBOL,
  rarity: Rarity.COMMON,
  isContainer: false,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  descriptionEn,
  descriptionFr,
};

export const HOLY_SYMBOLS_2014: Equipment[] = [
  {
    ...base,
    name: EquipmentName.AMULET,
    weight: 1,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base,
    name: EquipmentName.EMBLEM,
    weight: 0,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base,
    name: EquipmentName.RELIQUARY,
    weight: 2,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
];
