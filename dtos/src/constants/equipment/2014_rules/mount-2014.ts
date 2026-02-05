import { Mount } from '~dtos/constants/equipment/equipment';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { MoneyType } from '~dtos/enums/money-type';
import { Source } from '~dtos/enums/source';

const base = (value: number, speed: number, carryingCapacity: number) => ({
  speed,
  carryingCapacity,
  image:
    "https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/mount.jpg",
  canStack: false,
  weight: 0,
  equipmentType: EquipmentType.MOUNT,
  cost: { value, currency: MoneyType.GOLD },
  rarity: Rarity.COMMON,
  isContainer: true,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A good mount can help you move more quickly through the wilderness, but its primary purpose is to carry the gear that would otherwise slow you down.",
          "An animal pulling a carriage, cart, chariot, sled, or wagon can move weight up to five times its base carrying capacity, including the weight of the vehicle. If multiple animals pull the same vehicle, they can add their carrying capacity together.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une bonne monture peut vous aider à vous déplacer plus rapidement en pleine nature, mais sa fonction première est de transporter le matériel qui, autrement, vous ralentirait.",
          "Un animal tirant une calèche, une charrette, un char, un traîneau ou un chariot peut déplacer jusqu'à cinq fois sa capacité de charge de base, poids du véhicule compris. Si plusieurs animaux tirent le même véhicule, ils peuvent additionner leurs capacités de charge.",
        ],
      },
    ],
  },
});

export const MOUNTS_2014: Mount[] = [
  {
    name: EquipmentName.CAMEL,
    ...base(50, 50, 480),
  },
  {
    name: EquipmentName.DONKEY_MULE,
    ...base(8, 40, 420),
  },
  {
    name: EquipmentName.DRAFT_HORSE,
    ...base(50, 40, 540),
  },
  {
    name: EquipmentName.ELEPHANT,
    ...base(200, 40, 1320),
  },
  {
    name: EquipmentName.MASTIFF,
    ...base(25, 40, 195),
  },
  {
    name: EquipmentName.PONY,
    ...base(30, 40, 225),
  },
  {
    name: EquipmentName.RIDING_HORSE,
    ...base(75, 60, 480),
  },
  {
    name: EquipmentName.WARHORSE,
    ...base(400, 60, 540),
  },
];
