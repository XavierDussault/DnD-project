import {
  EquipmentPack,
  EquipmentPackItem,
} from '~dtos/constants/equipment/equipment';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { ToolName } from '~dtos/enums/equipment/tools/tool-name';
import { MoneyType } from '~dtos/enums/money-type';
import { Source } from '~dtos/enums/source';

const base = (
  value: number,
  descriptionEn: string,
  descriptionFr: string,
  items: EquipmentPackItem[],
) => ({
  items,
  image:"https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/pack.jpg",
  canStack: true,
  weight: 0,
  equipmentType: EquipmentType.EQUIPMENT_PACK,
  cost: { value, currency: MoneyType.GOLD },
  rarity: Rarity.COMMON,
  isContainer: false,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  descriptionEn: {
    paragraphs: [
      {
        content: [descriptionEn],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [descriptionFr],
      },
    ],
  },
});

export const PACKS_2014: EquipmentPack[] = [
  {
    name: EquipmentName.BURGLARS_PACK,
    ...base(
      16,
      'Includes a backpack, a bag of 1,000 ball bearings, 10 feet of string, a bell, 5 candles, a crowbar, a hammer, 10 pitons, a hooded lantern, 2 flasks of oil, 5 days rations, a tinderbox, and a waterskin. The pack also has 50 feet of hempen rope strapped to the side of it.',
      "Comprend un sac à dos, un sac de 1000 billes, 15 pieds de ficelle, une cloche, 5 bougies, un pied-de-biche, un marteau, 10 pitons, une lanterne à capuchon, 2 fioles d'huile, 5 jours de rations, un briquet et une outre. Le sac est également équipé de 50 pieds de corde de chanvre attachée sur le côté.",
      [
        { equipmentName: EquipmentName.BACKPACK, quantity: 1 },
        { equipmentName: EquipmentName.BALL_BEARINGS, quantity: 1000 },
        { equipmentName: EquipmentName.STRING, quantity: 1 },
        { equipmentName: EquipmentName.BELL, quantity: 1 },
        { equipmentName: EquipmentName.CANDLE, quantity: 5 },
        { equipmentName: EquipmentName.CROWBAR, quantity: 1 },
        { equipmentName: EquipmentName.HAMMER, quantity: 1 },
        { equipmentName: EquipmentName.PITON, quantity: 10 },
        { equipmentName: EquipmentName.LANTERN_HOODED, quantity: 1 },
        { equipmentName: EquipmentName.OIL_FLASK, quantity: 2 },
        { equipmentName: EquipmentName.RATION, quantity: 5 },
        { equipmentName: EquipmentName.TINDERBOX, quantity: 1 },
        { equipmentName: EquipmentName.WATERSKIN, quantity: 1 },
        { equipmentName: EquipmentName.ROPE_HEMPEN, quantity: 1 },
      ],
    ),
  },
  {
    name: EquipmentName.DIPLOMATS_PACK,
    ...base(
      39,
      'Includes a chest, 2 cases for maps and scrolls, a set of fine clothes, a bottle of ink, an ink pen, a lamp, 2 flasks of oil, 5 sheets of paper, a vial of perfume, sealing wax, and soap.',
      "Comprend un coffre, 2 étuis pour cartes et parchemins, un ensemble de beaux vêtements, une bouteille d'encre, un stylo à encre, une lampe, 2 flacons d'huile, 5 feuilles de papier, une fiole de parfum, de la cire à cacheter et du savon.",
      [
        { equipmentName: EquipmentName.CHEST, quantity: 1 },
        { equipmentName: EquipmentName.CASE_MAP_OR_SCROLL, quantity: 2 },
        { equipmentName: EquipmentName.CLOTHES_FINE, quantity: 1 },
        { equipmentName: EquipmentName.INK, quantity: 1 },
        { equipmentName: EquipmentName.INK_PEN, quantity: 1 },
        { equipmentName: EquipmentName.LAMP, quantity: 1 },
        { equipmentName: EquipmentName.OIL_FLASK, quantity: 2 },
        { equipmentName: EquipmentName.PAPER, quantity: 5 },
        { equipmentName: EquipmentName.PERFUME, quantity: 1 },
        { equipmentName: EquipmentName.SEALING_WAX, quantity: 1 },
        { equipmentName: EquipmentName.SOAP, quantity: 1 },
      ],
    ),
  },
  {
    name: EquipmentName.DUNGEONEERS_PACK,
    ...base(
      12,
      'Includes a backpack, a crowbar, a hammer, 10 pitons, 10 torches, a tinderbox, 10 days of rations, and a waterskin. The pack also has 50 feet of hempen rope strapped to the side of it.',
      'Comprend un sac à dos, un pied-de-biche, un marteau, 10 pitons, 10 torches, un briquet, 10 jours de rations et une gourde. Le sac est également équipé de 50 pieds de corde de chanvre attachée sur le côté.',
      [
        { equipmentName: EquipmentName.BACKPACK, quantity: 1 },
        { equipmentName: EquipmentName.CROWBAR, quantity: 1 },
        { equipmentName: EquipmentName.HAMMER, quantity: 1 },
        { equipmentName: EquipmentName.PITON, quantity: 10 },
        { equipmentName: EquipmentName.TORCH, quantity: 10 },
        { equipmentName: EquipmentName.TINDERBOX, quantity: 1 },
        { equipmentName: EquipmentName.RATION, quantity: 10 },
        { equipmentName: EquipmentName.WATERSKIN, quantity: 1 },
        { equipmentName: EquipmentName.ROPE_HEMPEN, quantity: 1 },
      ],
    ),
  },
  {
    name: EquipmentName.ENTERTAINERS_PACK,
    ...base(
      40,
      'Includes a backpack, a bedroll, 2 costumes, 5 candles, 5 days of rations, a waterskin, and a disguise kit.',
      'Comprend un sac à dos, un sac de couchage, 2 costumes, 5 bougies, 5 jours de rations, une gourde et un kit de déguisement.',
      [
        { equipmentName: EquipmentName.BACKPACK, quantity: 1 },
        { equipmentName: EquipmentName.BEDROLL, quantity: 1 },
        { equipmentName: EquipmentName.CLOTHES_COSTUME, quantity: 2 },
        { equipmentName: EquipmentName.CANDLE, quantity: 5 },
        { equipmentName: EquipmentName.RATION, quantity: 5 },
        { equipmentName: EquipmentName.WATERSKIN, quantity: 1 },
        { equipmentName: ToolName.DISGUISE_KIT, quantity: 1 },
      ],
    ),
  },
  {
    name: EquipmentName.EXPLORERS_PACK,
    ...base(
      10,
      'Includes a backpack, a bedroll, a mess kit, a tinderbox, 10 torches, 10 days of rations, and a waterskin. The pack also has 50 feet of hempen rope strapped to the side of it.',
      'Comprend un sac à dos, un sac de couchage, une gamelle, un briquet, 10 torches, des rations pour 10 jours et une gourde. Le sac est également équipé de 50 pieds de corde de chanvre attachée sur le côté.',
      [
        { equipmentName: EquipmentName.BACKPACK, quantity: 1 },
        { equipmentName: EquipmentName.BEDROLL, quantity: 1 },
        { equipmentName: EquipmentName.MESS_KIT, quantity: 1 },
        { equipmentName: EquipmentName.TINDERBOX, quantity: 1 },
        { equipmentName: EquipmentName.TORCH, quantity: 10 },
        { equipmentName: EquipmentName.RATION, quantity: 10 },
        { equipmentName: EquipmentName.WATERSKIN, quantity: 1 },
        { equipmentName: EquipmentName.ROPE_HEMPEN, quantity: 1 },
      ],
    ),
  },
  {
    name: EquipmentName.PRIESTS_PACK,
    ...base(
      19,
      'Includes a backpack, a blanket, 10 candles, a tinderbox, an alms box, 2 blocks of incense, a censer, vestments, 2 days of rations, and a waterskin.',
      "Comprend un sac à dos, une couverture, 10 bougies, un briquet, une boîte à aumônes, 2 blocs d'encens, un encensoir, des vêtements, 2 jours de rations et une outre à eau.",
      [
        { equipmentName: EquipmentName.BACKPACK, quantity: 1 },
        { equipmentName: EquipmentName.BLANKET, quantity: 1 },
        { equipmentName: EquipmentName.CANDLE, quantity: 10 },
        { equipmentName: EquipmentName.TINDERBOX, quantity: 1 },
        { equipmentName: EquipmentName.ALMS_BOX, quantity: 1 },
        { equipmentName: EquipmentName.BLOCK_OF_INCENSE, quantity: 2 },
        { equipmentName: EquipmentName.CENSER, quantity: 1 },
        { equipmentName: EquipmentName.VESTMENTS, quantity: 1 },
        { equipmentName: EquipmentName.RATION, quantity: 2 },
        { equipmentName: EquipmentName.WATERSKIN, quantity: 1 },
      ],
    ),
  },
  {
    name: EquipmentName.SCHOLARS_PACK,
    ...base(
      40,
      'Includes a backpack, a book of lore, a bottle of ink, an ink pen, 10 sheets of parchment, a little bag of sand, and a small knife.',
      "Comprend un sac à dos, un livre de traditions, une bouteille d'encre, un stylo à encre, 10 feuilles de parchemin, un petit sac de sable et un petit couteau.",
      [
        { equipmentName: EquipmentName.BACKPACK, quantity: 1 },
        { equipmentName: EquipmentName.BOOK, quantity: 1 },
        { equipmentName: EquipmentName.INK, quantity: 10 },
        { equipmentName: EquipmentName.PARCHMENT, quantity: 10 },
        { equipmentName: EquipmentName.LITTLE_BAG_OF_SAND, quantity: 1 },
        { equipmentName: EquipmentName.SMALL_KNIFE, quantity: 1 },
      ],
    ),
  },
];
